import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [
    {
      id: 1,
      title: 'Microservices Banking Application',
      description: 'A comprehensive banking application built with microservices architecture. Implements account management, transactions, and payment processing with real-time notifications using Kafka.',
      technologies: ['Spring Boot', 'Kafka', 'Angular', 'PostgreSQL', 'Docker', 'Kubernetes'],
      githubLink: 'https://github.com'
    },
    {
      id: 2,
      title: 'AWS Cloud Deployment Platform',
      description: 'Cloud-native application deployed on AWS with containerized services. Includes S3 for storage, EC2 for compute, and auto-scaling capabilities for handling variable load.',
      technologies: ['AWS', 'Docker', 'EC2', 'S3', 'CloudFormation', 'Spring Boot'],
      githubLink: 'https://github.com'
    },
    {
      id: 3,
      title: 'API Gateway & Service Mesh',
      description: 'Centralized API Gateway for managing multiple microservices. Implements rate limiting, authentication, and request routing. Integrated with service discovery for dynamic scaling.',
      technologies: ['Spring Cloud Gateway', 'Eureka', 'Spring Security', 'REST APIs', 'Load Balancing'],
      githubLink: 'https://github.com'
    },
    {
      id: 4,
      title: 'Real-time Analytics Dashboard',
      description: 'Interactive dashboard for real-time data visualization. Built with Angular frontend consuming REST APIs built with Spring Boot, displaying metrics and analytics.',
      technologies: ['Angular', 'Spring Boot', 'Chart.js', 'WebSockets', 'TypeScript', 'CSS3'],
      githubLink: 'https://github.com'
    },
    {
      id: 5,
      title: 'CI/CD Pipeline Automation',
      description: 'Automated deployment pipeline using Jenkins, Docker, and Kubernetes. Implements automated testing, code quality checks, and production deployment strategies.',
      technologies: ['Jenkins', 'Docker', 'Kubernetes', 'Git', 'SonarQube', 'Ansible'],
      githubLink: 'https://github.com'
    },
    {
      id: 6,
      title: 'Fintech Payment System',
      description: 'Secure payment processing system for financial transactions. Implements encryption, audit logging, and compliance with PCI-DSS standards.',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'REST APIs', 'AWS'],
      githubLink: 'https://github.com'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
