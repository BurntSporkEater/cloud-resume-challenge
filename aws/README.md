## Using CloudFormation

We have multiple options for IaC:
- CloudFormation
- CDK
- Terraform

We are going to use CloudFormation because its simple to use

## Install Ansible

```sh
pip install boto3 botocore
pipx install --include-deps ansible
anisible-galaxy collection install amazon.aws
```

## Edit Vault

We are going to store all of our configuration in a vault.
We don't have to, but just for learning we'll use a vault even for non-sensitive information

```sh
cd aws
ansible-vault create playbooks/vaults/prod.yml
ansible-vault edit playbooks/vaults/prod.yml
ansible-vault view playbooks/vaults/prod.yml
```

## Consideration with boto3

When trying to deploy the cloudformation template 
I had complanits about boto3 not being installed
despite running `pip install boto3`.

It looks as though ansible creates their own 
Python virtual environment.

We'll attempt to install directly against the ansible venv and see that resolves our issue.

```sh
/usr/local/py-utils/venvs/ansible/bin/python -m pip install --upgrade pip
/usr/local/py-utils/venvs/ansible/bin/python -m pip install --upgrade botocore boto3
```

## Install Deps for Ansible

```sh
ansible-galaxy collection install -r requirements.txt
```

## Install SAM CLI

We need to install AWS SAM CLI and AWS CLI

AWS SAM CLI expects to use a profile so even 
if you set the AWS env vars it will ignore it