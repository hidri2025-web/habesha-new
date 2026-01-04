//package com.habesha.backend.controller;
//
//import org.springframework.web.bind.annotation.*;
//import java.util.List;
//import com.habesha.model.ClassWorkshop;
//import com.habesha.repository.ClassRepository;
//
//@RestController
//@RequestMapping("/api/classes")
//@CrossOrigin(origins = "http://localhost:3000")
//public class ClassController {
//    private final ClassRepository classRepository;
//
//    public ClassController(ClassRepository classRepository) {
//        this.classRepository = classRepository;
//    }
//
//    @GetMapping
//    public List<ClassWorkshop> getAllClasses() {
//        return classRepository.findAll();
//    }
//
//    @PostMapping
//    public ClassWorkshop createClass(@RequestBody ClassWorkshop cls) {
//        return classRepository.save(cls);
//    }
//}
