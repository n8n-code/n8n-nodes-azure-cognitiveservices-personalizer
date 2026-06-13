import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureCognitiveservicesPersonalizerApi implements ICredentialType {
        name = 'N8nDevAzureCognitiveservicesPersonalizerApi';

        displayName = 'Azure Cognitiveservices Personalizer API';

        icon: Icon = { light: 'file:../nodes/AzureCognitiveservicesPersonalizer/azure-cognitiveservices-personalizer.png', dark: 'file:../nodes/AzureCognitiveservicesPersonalizer/azure-cognitiveservices-personalizer.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Cognitiveservices Personalizer API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
