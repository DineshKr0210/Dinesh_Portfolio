import { Component, OnInit } from '@angular/core';
import { Experience } from '../../models/experience.model';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements OnInit {
  experiences: Experience[] = [
    {
      id: 1,
      company: 'Deloitte USI',
      duration: '2025 - Present',
      role: 'Full Stack Developer',
      description: [
        'Migrated monolithic application to microservices architecture',
        'Implemented OpenShift deployment with CI/CD pipeline',
        'Redesigned Angular UI with modern design patterns',
        'Implemented reactive programming and WebClient for service communication.'
      ],
      technologies: ['Java', 'Spring Boot', 'Angular', 'OpenShift', 'Docker', 'Kubernetes', 'CI/CD']
    },
    {
      id: 2,
      company: 'Intellect Design Arena',
      duration: '2024-2025',
      role: 'Full Stack Developer',
      description: [
        'Developed fintech applications for banking systems',
        'Integrated Kafka for event-driven architecture',
        'Worked with Kubernetes for container orchestration',
        'Implemented API Gateway for microservices communication'
      ],
      technologies: ['Java', 'Kafka', 'Kubernetes', 'Spring Cloud', 'Fintech']
    },
    {
      id: 3,
      company: 'Cognizant',
      duration: '2022 - 2024',
      role: 'Software Developer',
      description: [
        'Developed backend services using Spring Boot',
        'Written comprehensive unit tests with JUnit and Mockito',
        'Collaborated on API development and testing',
        'Contributed to agile development practices'
      ],
      technologies: ['Java', 'Spring Boot', 'JUnit', 'Mockito', 'REST APIs']
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
