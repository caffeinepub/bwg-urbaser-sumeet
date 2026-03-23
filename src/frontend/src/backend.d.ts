import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BinType {
    name: string;
    description: string;
    pricePerDay: number;
    capacityLiters: bigint;
}
export interface backendInterface {
    addBinType(name: string, capacityLiters: bigint, description: string, pricePerDay: number): Promise<void>;
    calculateBins(totalWasteLiters: bigint): Promise<Array<[string, bigint]>>;
    clearBinTypes(): Promise<void>;
    getBinTypes(): Promise<Array<BinType>>;
}
