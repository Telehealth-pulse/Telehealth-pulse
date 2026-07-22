package com.telehealth.pulse.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaWebController {

    @RequestMapping(value = {
        "/",
        "/login",
        "/register",
        "/patient-dashboard",
        "/intake",
        "/triage",
        "/history",
        "/profile",
        "/doctor-dashboard",
        "/admin-dashboard"
    })
    public String forwardSpaRoutes() {
        return "forward:/index.html";
    }
}
