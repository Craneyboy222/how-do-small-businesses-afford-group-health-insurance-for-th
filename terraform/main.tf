provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "file_storage" {
  bucket = "health-insurance-docs-bucket"
  acl    = "private"
}

resource "aws_rds_instance" "postgres" {
  allocated_storage    = 10
  engine               = "postgres"
  instance_class       = "db.t2.micro"
  name                 = "health_insurance_db"
  username             = "admin"
  password             = "supersecurepassword"
  parameter_group_name = "default.postgres9.6"
}