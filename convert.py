import numpy as np

def parse_obj_file(filepath):
    """Parse OBJ file and extract vertices and faces"""
    vertices = []
    faces = []
    
    with open(filepath, 'r') as f:
        for line in f:
            line = line.strip()
            
            # Parse vertices (lines starting with 'v ')
            if line.startswith('v '):
                parts = line.split()
                vertex = {
                    'x': float(parts[1]),
                    'y': float(parts[2]),
                    'z': float(parts[3])
                }
                vertices.append(vertex)
            
            # Parse faces (lines starting with 'f ')
            elif line.startswith('f '):
                parts = line.split()
                # OBJ indices start at 1, convert to 0-based
                face = [int(p.split('/')[0]) - 1 for p in parts[1:]]
                faces.append(face)
    
    return vertices, faces


def format_vertices_js(vertices):
    """Format vertices as JavaScript objects"""
    output = ""
    for v in vertices:
        output += f"    {{x:{v['x']},y:{v['y']},z:{v['z']}}},\n"
    return output.rstrip(',\n')  # Remove trailing comma


def format_faces_js(faces):
    """Format faces as JavaScript arrays"""
    output = ""
    for face in faces:
        face_str = ','.join(map(str, face))
        output += f"    [{face_str}],\n"
    return output.rstrip(',\n')  # Remove trailing comma


def obj_to_js_format(obj_filepath, output_filepath=None):
    """Convert OBJ file to JavaScript format and optionally save to file"""
    
    # Parse the OBJ file
    vertices, faces = parse_obj_file(obj_filepath)
    
    print(f"Parsed {len(vertices)} vertices and {len(faces)} faces\n")
    
    # Format output
    vertices_js = format_vertices_js(vertices)
    faces_js = format_faces_js(faces)
    
    output = f"// Vertices\n{vertices_js}\n\n// Faces\n{faces_js}"
    
    # Print to console
    print(output)
    
    # Save to file if specified
    if output_filepath:
        with open(output_filepath, 'w') as f:
            f.write(output)
        print(f"\n\nSaved to {output_filepath}")
    
    return vertices, faces


# Example usage
if __name__ == "__main__":
    # Replace 'model.obj' with your OBJ file path
    obj_file = 'eyeball.obj'
    
    # Option 1: Just print to console
    # vertices, faces = obj_to_js_format(obj_file)
    
    # Option 2: Save to a file
    vertices, faces = obj_to_js_format(obj_file, 'output.txt')
    
    # You can also get the formatted strings separately if needed
    # vertices_string = format_vertices_js(vertices)
    # faces_string = format_faces_js(faces)