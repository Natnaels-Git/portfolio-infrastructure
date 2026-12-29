import * as cdk from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { PortfolioInfrastructureStack } from '../lib/portfolio-infrastructure-stack';

const app = new cdk.App();

const stack = new PortfolioInfrastructureStack(
  app,
  'TestPortfolioStack'
);

const template = Template.fromStack(stack);

// Test 1: Amplify application exists
test('Amplify application is created', () => {
  template.resourceCountIs('AWS::Amplify::App', 1);
});

// Test 2: Static website hosting is configured
test('Amplify uses static website hosting', () => {
  template.hasResourceProperties('AWS::Amplify::App', {
    Name: 'Cloud-Engineer-Portfolio',
    Platform: 'WEB',
    Repository: 'https://github.com/Natnaels-Git/Portfolio-app',
  });
});

// Test 3: Production branch is configured
test('Production branch is created', () => {
  template.hasResourceProperties('AWS::Amplify::Branch', {
    BranchName: 'main',
    Stage: 'PRODUCTION',
  });
});

// Test 4: Automatic CI/CD builds are enabled
test('Automatic deployment is enabled', () => {
  template.hasResourceProperties('AWS::Amplify::Branch', {
    EnableAutoBuild: true,
  });
});

// Test 5: GitHub credential uses Secrets Manager
test('GitHub token is securely referenced', () => {
  template.hasResourceProperties('AWS::Amplify::App', {
    AccessToken:
      '{{resolve:secretsmanager:portfolio/github-token:SecretString:githubToken::}}',
  });
});

// Test 6: Website URL output exists
test('Portfolio website URL is exported as a stack output', () => {
  template.hasOutput('PortfolioWebsiteURL', {
    Description: 'Live portfolio website URL',
  });
});