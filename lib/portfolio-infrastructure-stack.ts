import * as cdk from 'aws-cdk-lib';
import * as amplify from 'aws-cdk-lib/aws-amplify';
import * as codebuild from 'aws-cdk-lib/aws-codebuild';
import { Construct } from 'constructs';

export class PortfolioInfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. GitHub authentication
    const githubToken = cdk.SecretValue.secretsManager(
      'portfolio/github-token',
      {
        jsonField: 'githubToken',
      }
    );

    // 2. Amplify application
    const amplifyApp = new amplify.CfnApp(
      this,
      'PortfolioAmplifyApp',
      {
        name: 'Cloud-Engineer-Portfolio',

        description: 'Cloud engineering portfolio powered by AWS Amplify, AWS CDK, and automated CI/CD pipelines',

        repository: 'https://github.com/Natnaels-Git/Portfolio-app',

        accessToken: githubToken.unsafeUnwrap(),

        platform: 'WEB',

        // 3. Build specification
        buildSpec: codebuild.BuildSpec.fromObjectToYaml({
          version: 1,

          frontend: {
            phases: {
              preBuild: {
                commands: [
                  'echo "Starting portfolio build"',
                  'npm ci',
                ],
              },

              build: {
                commands: [
                  'echo "Building Next.js application"',
                  'npm run build',
                  'echo "Build completed"',
                ],
              },
            },

            artifacts: {
              baseDirectory: 'out',
              files: ['**/*'],
            },

            cache: {
              paths: [
                '.next/cache/**/*',
              ],
            },
          },
        }).toBuildSpec(),
      }
    );

    // 4. Production branch
    const productionBranch = new amplify.CfnBranch(
      this,
      'PortfolioProductionBranch',
      {
        appId: amplifyApp.attrAppId,

        branchName: 'main',

        stage: 'PRODUCTION',

        enableAutoBuild: true,
      }
    );

    // 5. Website URL output
    new cdk.CfnOutput(this, 'PortfolioWebsiteURL', {
      value: `https://${productionBranch.branchName}.${amplifyApp.attrDefaultDomain}`,

      description: 'Live portfolio website URL',
    });
  }
}