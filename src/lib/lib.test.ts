import { test } from "node:test";
import assert from "node:assert/strict";
import { leerCSV, extraerItems } from "./hoja.js";
import { enPesos, prolijo, secciones } from "./carta.ts";
import { estadoHoy } from "./horario.ts";

test("lee comillas, comas y precios con distintos formatos", () => {
  const items = extraerItems(leerCSV('CAFETERIA,PRECIO\r\n"Licuado, chico","7,500"\r\nRemo,$ 5.000\nTé,"3500,00"\n,\nSin precio,'));
  assert.deepEqual(items, [{ nombre: "Licuado, chico", precio: 7500 }, { nombre: "Remo", precio: 5000 }, { nombre: "Té", precio: 3500 }, { nombre: "Sin precio", precio: "" }]);
});

test("emprolija nombres sin tocar marcas", () => {
  assert.equal(prolijo("Infusión Doble con Tostadas con queso Y mermelada mas Jugo de Naranja"), "Infusión doble con tostadas con queso y mermelada más jugo de naranja");
  assert.equal(prolijo("Cerveza lata Quilmes"), "Cerveza lata Quilmes");
  assert.equal(prolijo("Medialunas con J. y Q."), "Medialunas con jamón y queso");
  assert.equal(prolijo("Facturas c/u"), "Facturas, cada una");
});

test("no pierde productos sin precio numérico ni inventa números", () => {
  const items = extraerItems(leerCSV('MENÚ,PRECIO\nTorta del día,Consultar\nJugo,\nCafé,3500 / 5500\nMedialuna,$ 600 c/u\nPan 1/2 kg,"2.500,00"\nMenu,900'));
  assert.deepEqual(items.map((i) => i.precio), ["Consultar", "", "3500 / 5500", "$ 600 c/u", 2500, 900]);
  assert.equal(enPesos(items[1].precio), "Consultar");
});

test("cada pestaña es una sección, completa y en orden", () => {
  const menu = ["Té raro", "Licuado", "Gaseosas", "Licuado"].map((nombre) => ({ nombre, precio: 1 }));
  const promos = ["Tostado", "Algo nuevo"].map((nombre) => ({ nombre, precio: 2 }));
  const partes = secciones({ menu, promos });
  assert.deepEqual(partes.map((p) => [p.titulo, p.items.map((i) => i.nombre)]), [["Menú", ["Té raro", "Licuado", "Gaseosas", "Licuado"]], ["Promociones", ["Tostado", "Algo nuevo"]]]);
  assert.deepEqual(secciones({ menu, promos: [] }).map((p) => p.titulo), ["Menú"]);
});

test("formatea pesos", () => {
  assert.equal(enPesos(12000), "$ 12.000");
  assert.equal(enPesos(900), "$ 900");
});

test("horario en hora de Rosario", () => {
  const a = (iso: string) => estadoHoy(new Date(`${iso}-03:00`)).texto;
  assert.equal(a("2026-12-28T05:00"), "Hoy abre a las 6:30");
  assert.equal(a("2026-12-28T06:30"), "Hoy hasta las 14");
  assert.equal(a("2026-12-28T14:00"), "Abre mañana a las 6:30");
  assert.equal(a("2027-01-02T12:59"), "Hoy hasta las 13");
  assert.equal(a("2027-01-02T13:00"), "Abre el lunes a las 6:30");
  assert.equal(a("2027-01-03T10:00"), "Abre mañana a las 6:30");
});
