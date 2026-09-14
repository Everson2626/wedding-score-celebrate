import type { User } from "@/types";

type Seed = [name: string, last4: string];

const seedsByTable: Record<string, Seed[]> = {
  "mesa-1": [
    ["João Vasconcelos", "1042"],
    ["Maria Ferraz", "2210"],
    ["Carlos Bittencourt", "3388"],
    ["Larissa Muniz", "4471"],
    ["Renato Aguiar", "5509"],
    ["Bianca Toledo", "6634"],
  ],
  "mesa-2": [
    ["Fernanda Alencar", "7712"],
    ["Diego Matoso", "8845"],
    ["Patrícia Nogueira", "9903"],
    ["Rodrigo Sampaio", "1187"],
    ["Camila Bastos", "2264"],
    ["Thiago Rennó", "3350"],
  ],
  "mesa-3": [
    ["Ana Beatriz Cordeiro", "4418"],
    ["Marcelo Prado", "5573"],
    ["Juliana Vasques", "6690"],
    ["Otávio Lemos", "7726"],
    ["Sabrina Paiva", "8881"],
    ["Gustavo Tavares", "9917"],
    ["Helena Quintela", "1053"],
  ],
  "mesa-4": [
    ["Rafael Monteiro", "2298"],
    ["Isabela Fontes", "3321"],
    ["Bruno Caldeira", "4465"],
    ["Natália Siqueira", "5502"],
    ["Vinícius Barroso", "6648"],
    ["Aline Furtado", "7784"],
  ],
  "mesa-5": [
    ["Pedro Henrique Sá", "8820"],
    ["Letícia Guerra", "9966"],
    ["Eduardo Rangel", "1129"],
    ["Mariana Vidal", "2275"],
    ["Felipe Drummond", "3312"],
    ["Sofia Castelo", "4458"],
    ["André Vilela", "5594"],
  ],
};

function buildUsers(): User[] {
  const list: User[] = [];
  let index = 1;
  for (const [tableId, seeds] of Object.entries(seedsByTable)) {
    for (const [name, last4] of seeds) {
      const id = `u-${String(index).padStart(2, "0")}`;
      list.push({
        id,
        name,
        phone: `(11) 9${String(1000 + index).slice(0, 4)}-${last4}`,
        tableId,
        role: "guest",
        qrCode: `USER:${id}`,
        points: 0,
      });
      index += 1;
    }
  }
  list.push({
    id: "a-01",
    name: "Cerimonial Beatriz",
    phone: "(11) 98888-0001",
    tableId: null,
    role: "admin",
    qrCode: "USER:a-01",
    points: 0,
  });
  list.push({
    id: "a-02",
    name: "DJ Marcos",
    phone: "(11) 98888-0002",
    tableId: null,
    role: "admin",
    qrCode: "USER:a-02",
    points: 0,
  });
  return list;
}

export const users: User[] = buildUsers();
