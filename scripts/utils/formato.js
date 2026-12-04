export function describirUbicacion(ciudad) {
    return [ciudad.name, ciudad.admin1, ciudad.country].filter(Boolean).join(", ");
}