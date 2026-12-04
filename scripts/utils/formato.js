export function describirUbicacion(ciudad) {
    return [ciudad.admin1, ciudad.country].filter(Boolean).join(", ");
}