import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMariadbPerformancerecommendations implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Mariadb Performancerecommendations',
                name: 'N8nDevAzureMariadbPerformancerecommendations',
                icon: { light: 'file:./azure-mariadb-performancerecommendations.png', dark: 'file:./azure-mariadb-performancerecommendations.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure management API enables CRUD operations for MariaDB resources: servers, databases, firewall rules, VNET rules, logs, and configs.',
                defaults: { name: 'Azure Mariadb Performancerecommendations' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMariadbPerformancerecommendationsApi',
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
			"options": [],
			"default": ""
		},
		
                ],
        };
}
