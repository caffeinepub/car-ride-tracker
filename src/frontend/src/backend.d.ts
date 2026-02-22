import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    editHeading(newHeading: string): Promise<void>;
    getElapsedTime(): Promise<bigint>;
    getHeading(): Promise<string>;
    log(): Promise<void>;
}
