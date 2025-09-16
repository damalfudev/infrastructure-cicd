#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { CicdangularProjectStack } from '../lib/cicdangular-project-stack';

const app = new cdk.App();
new CicdangularProjectStack(app, 'CicdangularProjectStack', {


  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION
  },
  stackName: `${process.env.ENV}-${process.env.PROJECT}-stack`
});

//tag
cdk.Tags.of(app).add('env', process.env.ENV as string);
cdk.Tags.of(app).add('PROJECT', process.env.PROJECT as string);