export const listar = () => fetch("/items").then(res => res.json());
