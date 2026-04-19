import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ProductInput {
    useCases: Array<string>;
    materialComposition: string;
    name: string;
    color: string;
    description: string;
    voltageRating: string;
    temperatureRange: string;
    certifications: Array<string>;
    width: string;
}
export type Timestamp = bigint;
export type InquiryId = bigint;
export type ProductId = bigint;
export interface InquiryInput {
    name: string;
    email: string;
    company: string;
    message: string;
    productInterest: string;
}
export interface Product {
    id: ProductId;
    useCases: Array<string>;
    materialComposition: string;
    name: string;
    color: string;
    description: string;
    voltageRating: string;
    temperatureRange: string;
    certifications: Array<string>;
    width: string;
}
export interface InquiryPublic {
    id: InquiryId;
    status: InquiryStatus;
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: Timestamp;
    productInterest: string;
    internalNotes: string;
}
export enum InquiryStatus {
    new_ = "new",
    quoteSent = "quoteSent",
    resolved = "resolved",
    contacted = "contacted"
}
export interface backendInterface extends _anon_class_13_1Interface {
}
