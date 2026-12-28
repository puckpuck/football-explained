/** Build a site link that includes the base path GitHub Pages needs. */
export const href = (path = "") => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;
export const formationHref = (id: string) => href(`formations/${id}/`);
