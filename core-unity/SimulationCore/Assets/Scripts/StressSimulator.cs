using UnityEngine;

[RequireComponent(typeof(MeshFilter))]
public class StressSimulator : MonoBehaviour
{
    private Mesh mesh;
    private Vector3[] baseVertices;

    [Header("Parámetros de Simulación")]
    [Tooltip("Escala espacial para evitar que la función exponencial se dispare al infinito")]
    public float scale = 0.1f;

    [Tooltip("Nivel de tensión aplicado (Este valor lo controlaremos desde Angular después)")]
    [Range(0f, 0.1f)]
    public float tension = 0.01f;

    void Start()
    {
        // Clonamos la malla original para no alterar el asset base de Unity
        mesh = GetComponent<MeshFilter>().mesh;
        baseVertices = mesh.vertices;
    }

    void Update()
    {
        Vector3[] vertices = new Vector3[baseVertices.Length];

        for (int i = 0; i < vertices.Length; i++)
        {
            Vector3 vertex = baseVertices[i];

            // Ajustamos las coordenadas a nuestra escala de cálculo
            float x = vertex.x * scale;
            float y = vertex.z * scale;

            // Aplicamos la función matemática: f(x,y) = 2e^x + 3e^y + 7x^2 + 7y + 1
            float deformacion = 2f * Mathf.Exp(x) + 3f * Mathf.Exp(y) + 7f * Mathf.Pow(x, 2) + 7f * y + 1f;

            // Multiplicamos por la 'tensión' para poder animar o controlar la magnitud del estrés
            vertex.y = deformacion * tension;

            vertices[i] = vertex;
        }

        // Asignamos los nuevos vértices y recalculamos las normales para que la iluminación sea físicamente correcta
        mesh.vertices = vertices;
        mesh.RecalculateNormals();
        mesh.RecalculateBounds();
    }
    // Esta es la puerta de enlace para Angular
    public void UpdateTensionFromWeb(float nuevaTension)
    {
        // Limitamos el valor por seguridad para que la malla no colapse
        tension = Mathf.Clamp(nuevaTension, 0f, 0.5f);
    }
}