using CourseManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace CourseManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController : ControllerBase
{
    private static List<Course> courses = new()
    {
        new Course { Id = 1, Title = "Angular Fundamentals", Instructor = "John Doe", Duration = 40 },
        new Course { Id = 2, Title = "C# Advanced", Instructor = "Jane Smith", Duration = 50 },
        new Course { Id = 3, Title = "Web Development Basics", Instructor = "Mike Johnson", Duration = 35 },
        new Course { Id = 4, Title = "Database Design", Instructor = "Sarah Williams", Duration = 45 }
    };
    
    private static int nextId = 5;

    /// <summary>
    /// Get all courses
    /// </summary>
    [HttpGet]
    public ActionResult<IEnumerable<Course>> GetCourses()
    {
        return Ok(courses);
    }

    /// <summary>
    /// Get a specific course by ID
    /// </summary>
    [HttpGet("{id}")]
    public ActionResult<Course> GetCourse(int id)
    {
        var course = courses.FirstOrDefault(c => c.Id == id);
        if (course == null)
        {
            return NotFound(new { message = $"Course with ID {id} not found" });
        }
        return Ok(course);
    }

    /// <summary>
    /// Create a new course
    /// </summary>
    [HttpPost]
    public ActionResult<Course> CreateCourse([FromBody] CreateCourseDto courseDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var course = new Course
        {
            Id = nextId++,
            Title = courseDto.Title,
            Instructor = courseDto.Instructor,
            Duration = courseDto.Duration
        };

        courses.Add(course);
        return CreatedAtAction(nameof(GetCourse), new { id = course.Id }, course);
    }

    /// <summary>
    /// Update an existing course
    /// </summary>
    [HttpPut("{id}")]
    public ActionResult<Course> UpdateCourse(int id, [FromBody] UpdateCourseDto courseDto)
    {
        var course = courses.FirstOrDefault(c => c.Id == id);
        if (course == null)
        {
            return NotFound(new { message = $"Course with ID {id} not found" });
        }

        if (!string.IsNullOrEmpty(courseDto.Title))
            course.Title = courseDto.Title;
        if (!string.IsNullOrEmpty(courseDto.Instructor))
            course.Instructor = courseDto.Instructor;
        if (courseDto.Duration > 0)
            course.Duration = courseDto.Duration;

        return Ok(course);
    }

    /// <summary>
    /// Delete a course
    /// </summary>
    [HttpDelete("{id}")]
    public ActionResult DeleteCourse(int id)
    {
        var course = courses.FirstOrDefault(c => c.Id == id);
        if (course == null)
        {
            return NotFound(new { message = $"Course with ID {id} not found" });
        }

        courses.Remove(course);
        return NoContent();
    }
}

/// <summary>
/// DTO for creating a new course
/// </summary>
public class CreateCourseDto
{
    public string Title { get; set; } = string.Empty;
    public string Instructor { get; set; } = string.Empty;
    public int Duration { get; set; }
}

/// <summary>
/// DTO for updating a course
/// </summary>
public class UpdateCourseDto
{
    public string? Title { get; set; }
    public string? Instructor { get; set; }
    public int Duration { get; set; }
}
