import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { configurationsDescription } from './resources/configurations';
import { evaluationsDescription } from './resources/evaluations';
import { logsDescription } from './resources/logs';
import { modelDescription } from './resources/model';

export class AzureCognitiveservicesPersonalizer implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Cognitiveservices Personalizer',
                name: 'N8nDevAzureCognitiveservicesPersonalizer',
                icon: { light: 'file:./azure-cognitiveservices-personalizer.png', dark: 'file:./azure-cognitiveservices-personalizer.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Cognitive Service for content targeting without complex data pre-analysis.',
                defaults: { name: 'Azure Cognitiveservices Personalizer' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureCognitiveservicesPersonalizerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Configurations",
					"value": "Configurations",
					"description": "Manages configuration operations."
				},
				{
					"name": "Evaluations",
					"value": "Evaluations",
					"description": "Manages counterfactual evaluation operations."
				},
				{
					"name": "Logs",
					"value": "Logs",
					"description": "Manages reinforcement learning logs."
				},
				{
					"name": "Model",
					"value": "Model",
					"description": "Manages reinforcement learning configuration operations."
				}
			],
			"default": ""
		},
		...configurationsDescription,
		...evaluationsDescription,
		...logsDescription,
		...modelDescription
                ],
        };
}
