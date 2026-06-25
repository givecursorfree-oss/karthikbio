export const CONTACT_LIMITS = {
    name: 120,
    email: 254,
    subject: 200,
    message: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFormData = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

export type ContactValidationFailure =
    | 'missing'
    | 'invalid_email'
    | 'name_too_long'
    | 'email_too_long'
    | 'subject_too_long'
    | 'message_too_long';

function trimField(value: unknown, max: number): string {
    if (typeof value !== 'string') return '';
    return value.trim().slice(0, max);
}

export function validateContactPayload(
    body: unknown
): { ok: true; data: ContactFormData } | { ok: false; reason: ContactValidationFailure } {
    if (!body || typeof body !== 'object') {
        return { ok: false, reason: 'missing' };
    }

    const raw = body as Record<string, unknown>;
    const name = trimField(raw.name, CONTACT_LIMITS.name);
    const email = trimField(raw.email, CONTACT_LIMITS.email);
    const subject = trimField(raw.subject, CONTACT_LIMITS.subject);
    const message = trimField(raw.message, CONTACT_LIMITS.message);

    if (!name || !email || !subject || !message) {
        return { ok: false, reason: 'missing' };
    }

    if (typeof raw.name === 'string' && raw.name.trim().length > CONTACT_LIMITS.name) {
        return { ok: false, reason: 'name_too_long' };
    }
    if (typeof raw.email === 'string' && raw.email.trim().length > CONTACT_LIMITS.email) {
        return { ok: false, reason: 'email_too_long' };
    }
    if (typeof raw.subject === 'string' && raw.subject.trim().length > CONTACT_LIMITS.subject) {
        return { ok: false, reason: 'subject_too_long' };
    }
    if (typeof raw.message === 'string' && raw.message.trim().length > CONTACT_LIMITS.message) {
        return { ok: false, reason: 'message_too_long' };
    }

    if (!EMAIL_PATTERN.test(email)) {
        return { ok: false, reason: 'invalid_email' };
    }

    return { ok: true, data: { name, email, subject, message } };
}

export function clampContactField(name: keyof ContactFormData, value: string): string {
    return value.slice(0, CONTACT_LIMITS[name]);
}

export function getFormSubmitUrl(email: string): string {
    return `https://formsubmit.co/ajax/${encodeURIComponent(email)}`;
}

/** FormSubmit returns success as a URL string; failures use the literal string "false". */
export function isFormSubmitSuccess(data: unknown): boolean {
    if (!data || typeof data !== 'object') return false;
    const success = (data as { success?: unknown }).success;
    return typeof success === 'string' && success.startsWith('http');
}

export function isFormSubmitActivationRequired(data: unknown): boolean {
    if (!data || typeof data !== 'object') return false;
    const message = (data as { message?: unknown }).message;
    return typeof message === 'string' && message.toLowerCase().includes('activation');
}
