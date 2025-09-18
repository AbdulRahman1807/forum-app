package com.example.Course.Registration.System.controller;

import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.CourseRegistory;
import com.example.Course.Registration.System.service.CourseService;

@RestController
public class CourseController {
	@Autowired
	CourseService courseService;
	@GetMapping("courses")
	public List<Course> availableCourses(){
		return courseService.availableCourses();
	}
	@GetMapping("courses/enrolled")
	public List<CourseRegistory> enrolledStudents(){
		return courseService.enrolledStudents();
	}
	@PostMapping("courses/register")
	public String enrollCourse(@RequestParam("name") String name,
			@RequestParam("emailId") String emailId,
			@RequestParam("courseName") String courseName) {
		courseService.enrollCourse(name,emailId,courseName);
		return "congrats "+name+" enrolled successfully in "+courseName;
		
	}

}
