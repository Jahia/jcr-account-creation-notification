/* Vitest setup: jest-dom matchers + global mocks for react-i18next and Apollo.
   Apollo's useQuery/useMutation are vi.fn() so individual tests can control
   loading / data / error and assert mutation calls. */
import '@testing-library/jest-dom/vitest';
import {vi} from 'vitest';

// react-i18next: t() returns the key, i18n.language defaults to 'en'
vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: key => key,
        i18n: {language: 'en'}
    })
}));

// @apollo/client: tests override useQuery/useMutation via mockReturnValue
vi.mock('@apollo/client', () => ({
    gql: (strings, ...values) => strings.reduce((acc, s, i) => acc + s + (values[i] ?? ''), ''),
    useQuery: vi.fn(() => ({loading: false, error: undefined, data: undefined})),
    useMutation: vi.fn(() => [vi.fn(), {loading: false}])
}));
