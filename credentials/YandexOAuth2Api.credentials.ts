import type { IAuthenticateGeneric, Icon, ICredentialType, INodeProperties } from 'n8n-workflow';

export class YandexOAuth2Api implements ICredentialType {
	name = 'yandexOAuth2Api';

	icon = 'file:disk.svg' as Icon;

	displayName = 'Yandex OAuth2 API';

	documentationUrl = 'https://yandex.com/dev/id/doc/en/';

	properties: INodeProperties[] = [
		{
			displayName: 'OAuth Token',
			name: 'oauthToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			required: true,
			default: '',
			description: 'The OAuth token for accessing Yandex API',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=OAuth {{$credentials.oauthToken}}',
			},
		},
	};
}
