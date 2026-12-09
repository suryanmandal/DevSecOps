variable "aws_region" {
  description = "AWS region for the portfolio environment."
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "Short project name used in resource names and tags."
  type        = string
  default     = "chargeops"
}

variable "environment" {
  description = "Environment name, such as dev or demo."
  type        = string
  default     = "dev"
}

variable "vpc_cidr" {
  description = "CIDR range for the VPC."
  type        = string
  default     = "10.20.0.0/16"
}

variable "availability_zones" {
  description = "Two Availability Zones in the selected region."
  type        = list(string)
  default     = ["ap-south-1a", "ap-south-1b"]

  validation {
    condition     = length(var.availability_zones) == 2
    error_message = "Provide exactly two Availability Zones."
  }
}

variable "container_port" {
  description = "Port exposed by the application container."
  type        = number
  default     = 8080
}
