using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace StudentApi.Models;

public class Course
{
    public int Id { get; set; }

    [Required, StringLength(20)]
    public string Code { get; set; } = string.Empty;

    [Required, StringLength(100)]
    public string Title { get; set; } = string.Empty;

    public int Credits { get; set; }

    [JsonIgnore]
    public List<Student> Students { get; set; } = [];
}
