import type { DeviceRecord } from './types';

/** Group by rooms or functions; `__none__` holds the devices without one. */
export type GroupBy = 'rooms' | 'functions';

export const NO_GROUP = '__none__';

export interface DeviceGroup {
    id: string;
    name: string | Record<string, string>;
    total: number;
    enabled: number;
}

function groupIds(device: DeviceRecord, by: GroupBy): string[] {
    return by === 'rooms' ? device.roomIds : device.functionIds;
}

/** Whether a device belongs to the room or function `id` (`__none__`: to none). */
export function inGroup(device: DeviceRecord, by: GroupBy, id: string): boolean {
    const ids = groupIds(device, by);
    return id === NO_GROUP ? ids.length === 0 : ids.includes(id);
}

/** The devices per room or function, with how many of them are active; a device in two rooms counts in both. */
export function deviceGroups(devices: DeviceRecord[], by: GroupBy): DeviceGroup[] {
    const groups = new Map<string, DeviceGroup>();
    for (const device of devices) {
        const ids = groupIds(device, by);
        for (const id of ids.length ? ids : [NO_GROUP]) {
            const group = groups.get(id) ?? { id, name: device.enumNames?.[id] ?? id, total: 0, enabled: 0 };
            group.total++;
            if (device.enabled) {
                group.enabled++;
            }
            groups.set(id, group);
        }
    }
    return [...groups.values()];
}
