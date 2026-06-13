import type { INodeProperties } from 'n8n-workflow';

export const logsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Logs"
					]
				}
			},
			"options": [
				{
					"name": "Log Delete",
					"value": "Log Delete",
					"action": "Deletes Logs.",
					"description": "Delete all generated logs.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/logs"
						}
					}
				},
				{
					"name": "Log Get Properties",
					"value": "Log Get Properties",
					"action": "Get Log Properties.",
					"description": "Get properties of generated logs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/logs/properties"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Logs"
					],
					"operation": [
						"Log Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /logs/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Logs"
					],
					"operation": [
						"Log Get Properties"
					]
				}
			}
		},
];
