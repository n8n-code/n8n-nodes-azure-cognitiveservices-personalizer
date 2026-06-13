import type { INodeProperties } from 'n8n-workflow';

export const configurationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Configurations"
					]
				}
			},
			"options": [
				{
					"name": "Policy Reset",
					"value": "Policy Reset",
					"action": "Reset Policy.",
					"description": "Resets the Learning settings of the Personalizer service to default.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/configurations/policy"
						}
					}
				},
				{
					"name": "Policy Get",
					"value": "Policy Get",
					"action": "Get Policy.",
					"description": "Get the Learning settings currently used by the Personalizer service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/configurations/policy"
						}
					}
				},
				{
					"name": "Service Configuration Get",
					"value": "Service Configuration Get",
					"action": "Get Service Configuration.",
					"description": "Get the Personalizer service configuration.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/configurations/service"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /configurations/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Configurations"
					],
					"operation": [
						"Policy Reset"
					]
				}
			}
		},
		{
			"displayName": "GET /configurations/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Configurations"
					],
					"operation": [
						"Policy Get"
					]
				}
			}
		},
		{
			"displayName": "GET /configurations/service",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Configurations"
					],
					"operation": [
						"Service Configuration Get"
					]
				}
			}
		},
];
