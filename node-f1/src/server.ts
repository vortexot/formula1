import fastify, { FastifyRequest, FastifyReply } from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

// EQUIPES
const teams = [
  { id: 1, name: "Red Bull Racing", base: "Milton Keynes, UK" },
  { id: 2, name: "Mercedes", base: "Brackley, UK" },
  { id: 3, name: "Ferrari", base: "Maranello, Italy" },
  { id: 4, name: "McLaren", base: "Woking, UK" },
  { id: 5, name: "Aston Martin", base: "Silverstone, UK" },
  { id: 6, name: "Alpine", base: "Enstone, UK" },
  { id: 7, name: "Williams", base: "Grove, UK" },
  { id: 8, name: "RB (Visa Cash App RB)", base: "Faenza, Italy" },
  { id: 9, name: "Kick Sauber", base: "Hinwil, Switzerland" },
  { id: 10, name: "Haas", base: "Kannapolis, USA" },
];

// PILOTOS
const drivers = [
  { id: 1, name: "Max Verstappen", teamId: 1 },
  { id: 2, name: "Sergio Perez", teamId: 1 },
  { id: 3, name: "Lewis Hamilton", teamId: 3 },
  { id: 4, name: "Charles Leclerc", teamId: 3 },
  { id: 5, name: "Lando Norris", teamId: 4 },
  { id: 6, name: "Oscar Piastri", teamId: 4 },
];

// CARROS
const cars = [
  { id: 1, model: "RB20", teamId: 1, engine: "Honda RBPT" },
  { id: 2, model: "W15", teamId: 2, engine: "Mercedes" },
  { id: 3, model: "SF-24", teamId: 3, engine: "Ferrari" },
  { id: 4, model: "MCL38", teamId: 4, engine: "Mercedes" },
  { id: 5, model: "AMR24", teamId: 5, engine: "Mercedes" },
  { id: 6, model: "A524", teamId: 6, engine: "Renault" },
];

// ROTAS

server.get("/teams", async () => {
  return { teams };
});

// 🔥 DRIVERS COM FILTRO (TIPADO)
server.get(
  "/drivers",
  async (
    request: FastifyRequest<{
      Querystring: {
        team?: string;
        teamId?: string;
        car?: string;
        name?: string;
      };
    }>,
    reply: FastifyReply
  ) => {
    const { team, teamId, car, name } = request.query;

    let result = drivers;

    if (name) {
      result = result.filter((d) =>
        d.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    if (team) {
      const foundTeam = teams.find((t) =>
        t.name.toLowerCase().includes(team.toLowerCase())
      );
      result = foundTeam
        ? result.filter((d) => d.teamId === foundTeam.id)
        : [];
    }

    if (teamId) {
      result = result.filter((d) => d.teamId === parseInt(teamId));
    }

    if (car) {
      const foundCar = cars.find((c) =>
        c.model.toLowerCase().includes(car.toLowerCase())
      );
      result = foundCar
        ? result.filter((d) => d.teamId === foundCar.teamId)
        : [];
    }

    return { drivers: result };
  }
);

server.get("/cars", async () => {
  return { cars };
});

// DRIVER POR ID
server.get(
  "/drivers/:id",
  async (
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      return reply.code(404).send({ message: "Driver Not Found" });
    }

    return { driver };
  }
);

// CARRO POR ID
server.get(
  "/cars/:id",
  async (
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const id = parseInt(request.params.id);
    const car = cars.find((c) => c.id === id);

    if (!car) {
      return reply.code(404).send({ message: "Car Not Found" });
    }

    return { car };
  }
);

// 🔥 RELAÇÃO COMPLETA
server.get("/full", async () => {
  const fullData = drivers.map((driver) => {
    const team = teams.find((t) => t.id === driver.teamId);
    const car = cars.find((c) => c.teamId === driver.teamId);

    return {
      ...driver,
      team,
      car,
    };
  });

  return { fullData };
});

server.listen({ port: 3333 }, () => {
  console.log("🚀 Server rodando na porta 3333");
});