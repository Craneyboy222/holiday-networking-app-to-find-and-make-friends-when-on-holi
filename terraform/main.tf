provider "aws" {
  region = "us-west-2"
}

resource "aws_instance" "app_instance" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "EnterpriseAppInstance"
  }
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-bucket"
  acl    = "private"
}

resource "aws_rds_instance" "app_db" {
  allocated_storage    = 20
  engine               = "postgres"
  engine_version       = "12.3"
  instance_class       = "db.t2.micro"
  name                 = "enterprise_db"
  username             = "user"
  password             = "password"
  parameter_group_name = "default.postgres12"
}