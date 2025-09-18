package com.example.Course.Registration.System.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.model.CourseRegistory;
import com.example.Course.Registration.System.repository.CourseRepo;
import com.example.Course.Registration.System.repository.CourseRegistoryRepo;


@Service
public class CourseService {
	@Autowired
	CourseRepo courseRepo;
	@Autowired
	CourseRegistoryRepo courseRegistoryRepo;
	public List<Course> availableCourses(){
		return courseRepo.findAll();
	}
	public List<CourseRegistory> enrolledStudents(){
		return courseRegistoryRepo.findAll();
	}
	public void enrollCourse(String name, String emailId, String courseName) {
		CourseRegistory courseRegistory = new CourseRegistory(name,emailId,courseName);
		courseRegistoryRepo.save(courseRegistory);
	}

}
