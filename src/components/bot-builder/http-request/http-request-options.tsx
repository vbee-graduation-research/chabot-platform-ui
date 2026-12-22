import type {
  HttpAuthType,
  HttpBodyType,
  HttpRequestMethod,
  HttpResponseType,
} from '@/types/bot-builder';

export const methods: readonly {
  value: HttpRequestMethod;
  label: string;
}[] = [
  { value: 'GET', label: 'GET' },
  { value: 'POST', label: 'POST' },
  { value: 'PUT', label: 'PUT' },
  { value: 'PATCH', label: 'PATCH' },
  { value: 'DELETE', label: 'DELETE' },
];

export const authTypes: readonly {
  value: HttpAuthType;
  label: string;
}[] = [
  { value: 'none', label: 'Không' },
  { value: 'api_key', label: 'API Key' },
  { value: 'bearer', label: 'Bearer Token' },
  { value: 'basic', label: 'Basic Auth' },
  { value: 'oauth2', label: 'OAuth 2.0' },
];

export const bodyTypes: readonly {
  value: HttpBodyType;
  label: string;
}[] = [
  { value: 'none', label: 'Không' },
  { value: 'json', label: 'JSON' },
  { value: 'form-urlencoded', label: 'Form URL-encoded' },
  { value: 'raw', label: 'Raw' },
];

export const responseTypes: readonly {
  value: HttpResponseType;
  label: string;
}[] = [
  { value: 'json', label: 'JSON' },
  { value: 'text', label: 'Văn bản' },
];
