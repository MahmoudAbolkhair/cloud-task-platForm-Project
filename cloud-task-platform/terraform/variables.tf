variable "aws_region" {
  description = "AWS deployment region"
  type        = string
  default     = "eu-central-1"
}

variable "project_name" {
  type    = string
  default = "cloud-task-platform"
}

variable "vpc_cidr" {
  type    = string
  default = "10.20.0.0/16"
}

variable "db_username" {
  type      = string
  sensitive = true
}

variable "db_password" {
  type      = string
  sensitive = true
}

variable "container_image" {
  description = "Full ECR image URI including tag"
  type        = string
  default     = "REPLACE_WITH_ECR_IMAGE_URI"
}
