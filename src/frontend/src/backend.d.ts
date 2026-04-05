import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CountdownEvent {
    id: bigint;
    name: string;
    targetTime: bigint;
}
export interface backendInterface {
    addEvent(name: string, targetTime: bigint): Promise<bigint>;
    deleteEvent(id: bigint): Promise<void>;
    getEvent(id: bigint): Promise<CountdownEvent>;
    getEvents(): Promise<Array<CountdownEvent>>;
}
