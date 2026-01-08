import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  mainTitle = "RESEARCH";
  conferences = [
    { city: 'PARIS', desc: 'Exploring the intersection of classical architecture and modern fine arts.', cat: 'Architecture', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800' },
    { city: 'SEOUL', desc: 'A deep dive into East Asian humanities and the evolution of digital arts.', cat: 'Humanities', img: 'https://media.istockphoto.com/id/464629385/photo/seoul-skyline.jpg?s=612x612&w=0&k=20&c=Wo9LYxk6L9z0VORPkMxjubMcAZfWAJtRJWVfiJR8jmw=' },
    { city: 'SAN FRANCISCO', desc: 'Technological advancements and breakthroughs in the digital age.', cat: 'Science', img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800' },
    { city: 'BOSTON', desc: 'Engineering excellence and the legacy of innovation in education.', cat: 'Engineering', img: 'https://www.travelandleisure.com/thmb/_aMbik8KZYsUKc_6_XNeAOzPi84=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/boston-massachusetts-BOSTONTG0221-719aef2eeb1c4929b6c839715e34a69e.jpg' }
  ];
}
