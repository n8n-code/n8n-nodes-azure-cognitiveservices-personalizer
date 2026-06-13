import type { INodeProperties } from 'n8n-workflow';

export const evaluationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Evaluations"
					]
				}
			},
			"options": [
				{
					"name": "Evaluations List",
					"value": "Evaluations List",
					"action": "List Evaluations.",
					"description": "List all the submitted evaluations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/evaluations"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /evaluations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Evaluations"
					],
					"operation": [
						"Evaluations List"
					]
				}
			}
		},
];
