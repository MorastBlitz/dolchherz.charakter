/**
 * Attribute und Erfahrungen.
 */
import { ATTRIBUT_KEY, ATTRIBUT_LABEL, getAttributModifikatoren } from "../../logic/derived";
import { ATTRIBUTE, type AttributName } from "../../model/gameData";
import type { SheetContext } from "../context";
import {
  attachTooltip,
  field,
  sectionTitle,
  stepperControl,
  textControl,
} from "../controls";

export function renderAttributes(ctx: SheetContext, parent: HTMLElement): void {
  const { char } = ctx;

  const section = parent.createDiv({ cls: "dh-section" });
  sectionTitle(section, "Attribute & Erfahrungen");

  const grid = section.createDiv({ cls: "dh-grid dh-grid--attributes" });
  for (const attribut of ATTRIBUTE) {
    renderAttributField(ctx, grid, attribut);
  }

  renderExperiences(ctx, section);
}

function renderAttributField(
  ctx: SheetContext,
  parent: HTMLElement,
  attribut: AttributName,
): void {
  const { char, index } = ctx;
  const key = ATTRIBUT_KEY[attribut];
  const basis = char.attribute[key];
  const modifikatoren = getAttributModifikatoren(char, attribut, index);
  const summe = modifikatoren.reduce(
    (gesamt, modifikator) => gesamt + modifikator.wert,
    0,
  );

  field(parent, ATTRIBUT_LABEL[attribut], (cell) => {
    const row = cell.createDiv({ cls: "dh-inline" });
    // Angezeigt wird der effektive Wert (Basis + Modifikatoren). Eine
    // Aenderung ueber −/+ wird auf den Basiswert zurueckgerechnet, damit der
    // gespeicherte Wert weiterhin nur das reine Attribut enthaelt.
    const stepper = stepperControl(row, basis + summe, {
      min: -3 + summe,
      max: 5 + summe,
      onChange: (value) =>
        ctx.update((draft) => {
          draft.attribute[key] = value - summe;
        }),
    });

    if (modifikatoren.length > 0) {
      const wert = stepper.querySelector(".dh-stepper__value");
      if (wert instanceof HTMLElement) {
        wert.addClass(summe > 0 ? "is-bonus" : "is-malus");
      }

      const info = row.createSpan({ cls: "dh-mod-info", text: "?" });
      attachTooltip(info, [
        `Basis: ${basis}`,
        ...modifikatoren.map(
          (modifikator) =>
            `${modifikator.quelle}: ${modifikator.wert > 0 ? "+" : ""}${modifikator.wert}`,
        ),
        `Gesamt: ${basis + summe}`,
      ]);
    }
  });
}

function renderExperiences(ctx: SheetContext, parent: HTMLElement): void {
  const { char } = ctx;
  const grid = parent.createDiv({ cls: "dh-grid dh-grid--experiences" });

  char.erfahrungen.forEach((erfahrung, index) => {
    field(grid, `Erfahrung ${index + 1}`, (cell) => {
      textControl(cell, erfahrung.name, "Bezeichnung", (value) =>
        ctx.update((draft) => {
          if (draft.erfahrungen[index]) {
            draft.erfahrungen[index].name = value;
          }
        }),
      );

      stepperControl(cell, erfahrung.mod, {
        min: 0,
        max: 6,
        onChange: (value) =>
          ctx.update((draft) => {
            if (draft.erfahrungen[index]) {
              draft.erfahrungen[index].mod = value;
            }
          }),
      });
    });
  });
}
