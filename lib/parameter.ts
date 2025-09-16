import 'dotenv/config';
import { Construct } from 'constructs';
import { CfnParameter } from 'aws-cdk-lib';

export default class Parameters extends Construct {

    public readonly environment: string;
    public readonly project: string;

    public readonly githubConnectionArn: string;
    public readonly githubOwner: string;
    public readonly githubBranch: string;

    public readonly FrontendRepo: string;

    
    /* Si tu quiere habilitar dominio personalizado entonces descomenta estas dos lineas 
    public readonly CertificateArn: string;
    public readonly FrontendDomainName: string;
     */
    
  
    constructor(scope: Construct, id: string) {
        super(scope, id);

        //Parametros  de dev y project - usando directamente variables de entorno
        this.environment = process.env.ENV || "dev";
        this.project = process.env.PROJECT || "cicdangular";

        //Parametros del Github para el stage de source del pipeline
        const githubConnectionArnParam = new CfnParameter(scope, "GithubConnectionArn", {
            type: "String",
            description: "Connection ARN, ejemplo: arn:aws:codeconnections:region:account-id:connection/connection-id"
        });

        const githubOwnerParam = new CfnParameter(scope, "GithubOwner", {
            type: "String",
            description: "Nombre del propietario/Owner del repositorio, ejemplo: github-user"
        });

        const githubBranchParam = new CfnParameter(scope, "GithubBranch", {
            type: "String",
            description: "Branch name, ejemplo: main",
            default: "main"
        });

        // Parametros de los nombre del repositorio del Frontend
        const userFrontendRepoParam = new CfnParameter(scope, "FrontendRepo", {
            type: "String",
            description: "repository name, ejemplo: onpe-etlv-citizen-frontend"
        });
        
        /* 
        Si tu quiere habilitar dominio personalizado entonces descomenta estas dos lineas

        // Parametros para el dominio para el Frontend del ciudadano 
        const userFrontendDomainNameParam = new CfnParameter(scope, "CitizenDomainName", {
            description: "domain name, ejemplo : etlv.deployedpe.com",
            allowedPattern: "[a-z0-9.-]+",

        });

        // Parametro para el certificado para el frontend y backend
        const CertificateArnParam = new CfnParameter(scope, "AdminCertificateArn", {
            description: "certificate ARN, ejemplo: arn:aws:acm:region:account-id:certificate/certificate-id",
            allowedPattern: "arn:aws:acm:[a-z0-9-]+:[0-9]{12}:certificate/[a-z0-9-]+",
        }); */

        this.githubConnectionArn = githubConnectionArnParam.valueAsString;
        this.githubOwner = githubOwnerParam.valueAsString;
        this.githubBranch = githubBranchParam.valueAsString;
        this.FrontendRepo = userFrontendRepoParam.valueAsString;
        /* 
        Si tu quiere habilitar dominio personalizado entonces descomenta estas dos lineas
        this.FrontendDomainName = userFrontendDomainNameParam.valueAsString;
        this.CertificateArn = CertificateArnParam.valueAsString;
         */

    }
}
