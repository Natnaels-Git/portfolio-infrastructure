#!/usr/bin/env node

import * as cdk from 'aws-cdk-lib';
import { PortfolioInfrastructureStack } from '../lib/portfolio-infrastructure-stack';

const app = new cdk.App();

new PortfolioInfrastructureStack(app, 'PortfolioInfrastructureStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'us-east-1',
  },
});