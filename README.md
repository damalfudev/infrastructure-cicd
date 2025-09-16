# Infrastructure CI/CD for Angular Applications

This project creates a complete CI/CD pipeline for Angular applications using AWS CDK, including S3 hosting, CloudFront distribution, and CodePipeline automation.

## 🏗️ Architecture

- **S3 Bucket**: Static website hosting
- **CloudFront**: CDN distribution
- **CodePipeline**: CI/CD automation
- **CodeBuild**: Angular build process
- **GitHub Integration**: Source code management

## 📋 Prerequisites

### 1. Node.js and npm
```bash
# Install Node.js (version 18 or higher)
node --version
npm --version
```

### 2. AWS CLI
```bash
# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Verify installation
aws --version
```

### 3. AWS CDK
```bash
# Install CDK globally
npm install -g aws-cdk

# Verify installation
cdk --version
```

### 4. AWS Credentials
Configure your AWS credentials using one of these methods:

**Option A: AWS CLI Configure**
```bash
aws configure
# Enter your:
# - AWS Access Key ID
# - AWS Secret Access Key
# - Default region (e.g., us-east-1)
# - Default output format (json)
```

**Option B: Environment Variables**
```bash
export AWS_ACCESS_KEY_ID=your-access-key
export AWS_SECRET_ACCESS_KEY=your-secret-key
export AWS_DEFAULT_REGION=us-east-1
```

### 5. GitHub Connection
You need to create a GitHub connection in AWS CodeStar Connections:
1. Go to AWS Console → CodePipeline → Settings → Connections
2. Create a new connection to GitHub
3. Copy the connection ARN for deployment

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/damalfudev/infrastructure-cicd.git
cd infrastructure-cicd
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Bootstrap CDK (First Time Only)
```bash
cdk bootstrap
```

## 🔧 Configuration

### Environment Variables (Optional)
Create a `.env` file for local development:
```bash
# AWS Configuration
CDK_DEFAULT_REGION=us-east-1
CDK_DEFAULT_ACCOUNT=your-account-id

# Project Configuration
ENV=dev
PROJECT=your-project-name
```

## 📦 Deployment

### Deploy with Parameters
You must provide the required parameters during deployment:

```bash
cdk deploy \
  --parameters GithubConnectionArn=arn:aws:codeconnections:region:account:connection/connection-id \
  --parameters GithubOwner=your-github-username \
  --parameters FrontendRepo=your-repository-name
```

### Parameter Descriptions

| Parameter | Description | Example |
|-----------|-------------|---------|
| `GithubConnectionArn` | AWS CodeStar connection ARN | `arn:aws:codeconnections:us-east-1:123456789012:connection/abc123` |
| `GithubOwner` | GitHub username or organization | `damalfudev` |
| `FrontendRepo` | Repository name | `frontend-angular` |
| `GithubBranch` | Branch name (optional, defaults to main) | `main` |

### Example Deployment Command
```bash
cdk deploy \
  --parameters GithubConnectionArn=arn:aws:codeconnections:us-east-1:590980992766:connection/238a16ad-d40d-45a9-b2ef-3334a63eb5a3 \
  --parameters GithubOwner=damalfudev \
  --parameters FrontendRepo=frontend-angular
```

## 🔍 Verification

After deployment, you'll get outputs:
- **WebSiteURL**: CloudFront distribution URL
- **WebSiteBucket**: S3 bucket name

Visit the WebSiteURL to see your deployed application.

## 📁 Project Structure

```
├── bin/
│   └── cicdangular-project.ts    # CDK app entry point
├── lib/
│   ├── cicdangular-project-stack.ts  # Main stack
│   ├── parameter.ts               # Parameters configuration
│   ├── website.ts                 # S3 + CloudFront setup
│   └── devops.ts                  # CI/CD pipeline setup
├── .env                           # Environment variables (local)
├── cdk.json                       # CDK configuration
└── package.json                   # Dependencies
```

## 🛠️ Customization

### Custom Domain (Optional)
To enable custom domain, uncomment the lines in `parameter.ts` and `website.ts`:
```typescript
// Uncomment these lines for custom domain
domainName: parameters.FrontendDomainName,
certificate: parameters.CertificateArn,
```

### Build Configuration
The CodeBuild project is configured for Angular applications. Modify `devops.ts` if you need different build commands.

## 🧹 Cleanup

To destroy the infrastructure:
```bash
cdk destroy
```

## 🐛 Troubleshooting

### Common Issues

1. **Token Resolution Error**: Ensure all required parameters are provided
2. **Permission Denied**: Check AWS credentials and permissions
3. **GitHub Connection**: Verify the connection ARN is correct and active

### Debug Commands
```bash
# Synthesize CloudFormation template
cdk synth

# Show differences
cdk diff

# List stacks
cdk list
```

## 📝 Notes

- The pipeline automatically triggers on pushes to the specified branch
- Build artifacts are stored in the generated S3 artifacts bucket
- CloudFront distribution may take 15-20 minutes to fully deploy
- Ensure your Angular project has the correct build output directory (`dist/hello-world-app`)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
