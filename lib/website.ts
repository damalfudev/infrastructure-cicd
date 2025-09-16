import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';

interface WebSiteProps {
    /* 
    Si tu quiere habilitar dominio personalizado entonces descomenta estas dos lineas
    readonly domainName: string;
    readonly certificate: string;
     */
    readonly env: string;
    readonly project: string;
}

export default class WebSite extends Construct {
    readonly bucketSPA: s3.Bucket;
    readonly distributionSPA: cloudfront.Distribution;

    constructor(scope: Construct, id: string, props: WebSiteProps) {
        super(scope, id);

        this.bucketSPA = new s3.Bucket(this, 'SPADamalfu', {
            blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
            bucketName: `${props.env}-${props.project}-angular`,


        });

        const S3ORIGINSPA = origins.S3BucketOrigin.withOriginAccessControl(this.bucketSPA);

        this.distributionSPA = new cloudfront.Distribution(this, 'DistributionSPA', {
            /* 
            Si tu quiere habilitar dominio personalizado entonces descomenta estas dos lineas y comenta las dos de abajo
            domainNames: [props.domainName],
            certificate: acm.Certificate.fromCertificateArn(this, 'CertificateSPA', props.certificate),
             */
            defaultBehavior: {
                origin: S3ORIGINSPA,
                viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
                cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
            },
            defaultRootObject: 'index.html',
        }
        );

    }
}