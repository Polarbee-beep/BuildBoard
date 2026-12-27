let commissions = [
  {
    id: 1,
    title: "Medieval castle",
    clientName: "Alex",
    buildType: "Medieval",
    description: "A small castle build",
    budget: 100,
    status: "Pending"
  }
];

let nextId = 2;

export function getAll({ search, limit, status } = {}) {
  let result = [...commissions];

  if (search) {
    const term = String(search).toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.clientName.toLowerCase().includes(term) ||
        c.buildType.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term)
    );
  }

  if (status) {
    result = result.filter((c) => c.status === status);
  }

  if (limit !== undefined) {
    const n = Number(limit);
    if (!Number.isNaN(n) && n > 0) {
      result = result.slice(0, n);
    }
  }

  return result;
}

export function getById(id) {
  return commissions.find((c) => c.id === id) ?? null;
}

export function create(data) {
  const commission = {
    id: nextId++,
    title: data.title,
    clientName: data.clientName,
    buildType: data.buildType,
    description: data.description,
    budget: data.budget,
    status: data.status || "Pending"
  };
  commissions.push(commission);
  return commission;
}

export function update(id, data) {
  const index = commissions.findIndex((c) => c.id === id);
  if (index === -1) return null;

  commissions[index] = {
    ...commissions[index],
    title: data.title,
    clientName: data.clientName,
    buildType: data.buildType,
    description: data.description,
    budget: data.budget,
    status: data.status !== undefined ? data.status : commissions[index].status
  };

  return commissions[index];
}

export function remove(id) {
  const index = commissions.findIndex((c) => c.id === id);
  if (index === -1) return false;
  commissions.splice(index, 1);
  return true;
}