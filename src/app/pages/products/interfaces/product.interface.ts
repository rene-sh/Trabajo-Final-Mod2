import { Products } from "../../../services/products";

export interface ProductResponse {
    products: Products[];
}

export interface Product {
    id: string;
    brand: string;        // Marca (Toyota, Ford, etc.)
    model: string;        // Modelo (Corolla, Mustang, etc.)
    year: number;         // Año de fabricación
    price: number;        // Precio aproximado
    imageUrl?: CarBrand;    // URL opcional de una imagen
    available: boolean;   // Si está disponible o no
    description?: string; // Descripción opcional
}
export enum CarBrand {
    audi = 'audi',
    bmw = 'bmw',
    chevy = 'chevrolet',
    ferrari = 'ferrari',
    ford = 'ford',
    honda = 'honda',
    nissan = 'nissan',
    mercedes = 'mercedes',
    porsche = 'porsche',
    toyota = 'toyota',
    volkswagen = 'volkswagen',
    sinlogo = 'sinlogo'
}

export const BRAND_LOGO: Record<CarBrand, string> = {
    [CarBrand.audi]: '/img/logos/audi.jpg',
    [CarBrand.bmw]: '/img/logos/bmw.jpg',
    [CarBrand.chevy]: '/img/logos/chevrolet.jpg',
    [CarBrand.ferrari]: '/img/logos/ferrari.png',
    [CarBrand.ford]: '/img/logos/ford.png',
    [CarBrand.honda]: '/img/logos/honda.png',
    [CarBrand.nissan]: '/img/logos/nissan.jpg',
    [CarBrand.mercedes]: '/img/logos/mercedes.jpg',
    [CarBrand.porsche]: '/img/logos/porsche.jpg',
    [CarBrand.toyota]: '/img/logos/toyota.jpg',
    [CarBrand.volkswagen]: '/img/logos/volkswagen.jpg',
    [CarBrand.sinlogo]: '/img/logos/sinlogo.jpg',

};