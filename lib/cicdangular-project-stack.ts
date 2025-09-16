import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import DevopsWeb from './devops';
import Parameters from './parameter';
import WebSite from './website';

export class CicdangularProjectStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const parameters = new Parameters(this, "Parameters");

    const webSite = new WebSite(this, "WebSite", {
      /* 
      Si tu quiere habilitar dominio personalizado entonces descomenta estas dos lineas:
      domainName: parameters.FrontendDomainName,
      certificate: parameters.CertificateArn,
       */
      env: parameters.environment,
      project: parameters.project
    }
    )

    new DevopsWeb(this, "DevopsWeb", {
      connectionArn: parameters.githubConnectionArn,
      repositoryName: parameters.FrontendRepo,
      branchName: parameters.githubBranch,
      targetBucket: webSite.bucketSPA,
      distributionSPA: webSite.distributionSPA,
      ownerRepo: parameters.githubOwner,
      env: parameters.environment,
      project: parameters.project
    })


    //outputs
    new cdk.CfnOutput(this, 'WebSiteURL', {
      value: `https://${webSite.distributionSPA.domainName}`,
      description: 'URL del sitio web desplegado',
      exportName: `${parameters.environment}-${parameters.project}-url`,
    });
    new cdk.CfnOutput(this, 'WebSiteBucket', {
      value: webSite.bucketSPA.bucketName,
      description: 'Bucket del sitio web',
      exportName: `${parameters.environment}-${parameters.project}-bucket`,
    });
  }
}
