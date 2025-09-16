import { Construct } from "constructs";
import * as codepipeline from "aws-cdk-lib/aws-codepipeline";
import * as codepipeline_actions from "aws-cdk-lib/aws-codepipeline-actions";
import * as codebuild from "aws-cdk-lib/aws-codebuild";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";

interface DevopsWebProps {
    readonly connectionArn: string;
    readonly repositoryName: string;
    readonly branchName: string;
    readonly ownerRepo: string;
    readonly targetBucket: s3.Bucket;
    readonly distributionSPA: cloudfront.Distribution;
    readonly env: string;
    readonly project: string;
}

export default class DevopsWeb extends Construct {
    connectionArnDEV: string;

    constructor(scope: Construct, id: string, props: DevopsWebProps) {
        super(scope, id);

        const pipeline = new codepipeline.Pipeline(this, "Pipeline")

        const sourceOutput = new codepipeline.Artifact();
        const BuiltOutput = new codepipeline.Artifact();

        pipeline.addStage({
            stageName: "Source",
            actions: [
                new codepipeline_actions.CodeStarConnectionsSourceAction({
                    actionName: `${props.env}-${props.project}-github`,
                    owner: props.ownerRepo,
                    connectionArn: props.connectionArn,
                    repo: props.repositoryName,
                    branch: props.branchName,
                    output: sourceOutput
                })
            ]

        });
        const codebuildProjectDamalfu = new codebuild.PipelineProject(this, "CodeBuild", {
            environment: {
                buildImage: codebuild.LinuxBuildImage.AMAZON_LINUX_2_5,
                computeType: codebuild.ComputeType.MEDIUM,
            },

            buildSpec: codebuild.BuildSpec.fromObjectToYaml({
                version: '0.2',
                phases: {
                    install: {
                        commands: [
                            'npm install -g @angular/cli',
                            'npm install'
                        ]
                    },
                    build: {
                        commands: [
                            'ng build --configuration production',

                        ]
                    }
                },
                artifacts: {
                    files: [
                        '**/*'
                    ],
                    'base-directory': 'dist/hello-world-app'
                }

            })
        })
        pipeline.addStage({
            stageName: "Build",
            actions: [
                new codepipeline_actions.CodeBuildAction({
                    actionName: `${props.env}-${props.project}-codebuild`,
                    project: codebuildProjectDamalfu,
                    input: sourceOutput,
                    outputs: [BuiltOutput]
                })
            ]
        })



        const deploys3action = new codepipeline_actions.S3DeployAction({
            actionName: `${props.env}-${props.project}-s3deploy`,
            bucket: props.targetBucket,
            input: BuiltOutput
        })

        pipeline.addStage({
            stageName: "Deploy",
            actions: [deploys3action]
        })
        props.targetBucket.grantWrite(pipeline.role)
    }
}