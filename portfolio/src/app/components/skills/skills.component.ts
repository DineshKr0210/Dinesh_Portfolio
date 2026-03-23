import { Component, OnInit } from '@angular/core';
import { SkillCategory } from '../../models/skill.model';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
  skillCategories: SkillCategory[] = [
    {
      category: 'Languages',
      skills: ['Java', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SQL']
    },
    {
      category: 'Backend Frameworks',
      skills: ['Spring Boot', 'Spring Cloud', 'Spring Security', 'Spring Data JPA', 'Microservices', 'REST APIs']
    },
    {
      category: 'Frontend Frameworks',
      skills: ['Angular', 'TypeScript', 'RxJS', 'Reactive Programming', 'Angular CLI', 'Component Design']
    },
    {
      category: 'Cloud & DevOps',
      skills: ['AWS', 'Azure', 'OpenShift', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins']
    },
    {
      category: 'Databases & Messaging',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Kafka', 'RabbitMQ', 'Redis']
    },
    {
      category: 'Tools & Platforms',
      skills: ['Git', 'Maven', 'Gradle', 'SonarQube', 'Jira', 'VS Code', 'IntelliJ IDEA']
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
