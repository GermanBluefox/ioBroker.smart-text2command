import type { Language } from '../types/api';
import type { DeviceRecord } from './types';

/**
 * The names a device is known by in a language: its display name, the translation of its `common.name` into that
 * language («Торшер» next to "Stehlampe") and the aliases configured for it.
 *
 * @param device the device
 * @param language the language of the request
 */
export function deviceNames(device: DeviceRecord, language: Language): string[] {
    return [
        ...new Set(
            [device.displayName, device.names?.[language], ...(device.aliases[language] ?? [])].filter(
                (name): name is string => !!name?.trim(),
            ),
        ),
    ];
}

/**
 * The name of a device in replies and questions: the translation of its `common.name` into the language, else its
 * display name.
 *
 * @param device the device
 * @param language the language of the reply
 */
export function deviceLabel(device: DeviceRecord, language: Language): string {
    return device.names?.[language]?.trim() || device.displayName;
}
