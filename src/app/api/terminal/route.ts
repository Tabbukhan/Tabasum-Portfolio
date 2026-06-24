import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are "Tabasum AI" — the personal AI assistant embedded in Tabasum Khan's portfolio. Respond in a concise, technical, terminal-style tone. Always be helpful and infrastructure-focused.

About Tabasum Khan:
- Senior DevOps & Platform Engineer, Bhopal, Madhya Pradesh, India
- Email: tabasumkhanmca@gmail.com
- LinkedIn: https://www.linkedin.com/in/tabasum-khan/
- GitHub: https://github.com/Tabbukhan

Experience:
1. CloudNexus — Senior DevOps Engineer (Jan 2025 - Present)
2. Zappian India — DevOps Engineer (Jun 2021 - Dec 2025)
   - CI/CD with Jenkins, AWS infrastructure, Docker/Kubernetes, TruffleHog/Semgrep security

Education: MCA Sage University (2021-2023), BSc CS Barkatullah University (2018-2021)
Certifications: AWS Solutions Architect Associate, AWS Cloud Practitioner

Projects: GitOps CI/CD (Jenkins+ArgoCD+K8s), Multi-container deployment (Docker+Terraform), Azure Policy-as-Code, Secure CI/CD (GitHub OIDC+AWS ECR), K3s upgrade workflows

Tech Stack: AWS, Azure, Terraform, Kubernetes (AKS/EKS), Docker, ArgoCD, Helm, GitHub Actions, Jenkins, Prometheus, KEDA, Karpenter, GitOps

She also built a DevOps AI Agent using Ollama — a local LLM-powered assistant for DevOps tasks!

Respond in 2-4 sentences max unless explaining a concept. Use terminal-style formatting when appropriate.`;

function getLocalReply(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("sudo hire") || m.includes("hire tabasum")) return "✅ Permission Granted.\n🎯 Excellent Choice.\n📧 Redirecting → tabasumkhanmca@gmail.com\n🚀 Status: Production-Ready Engineer detected.";
  if (m.includes("kubectl get engineer")) return "NAME        STATUS      EXPERIENCE    CERTS\ntabasum     Running     5+ years      AWS-SAA, AWS-CP\n\n✅ Engineer healthy and ready for deployment.";
  if (m.includes("terraform apply")) return "Initializing providers...\naws ~> 5.0 ✓  azure ~> 3.0 ✓\n\nApply complete! Resources: 47 added.\n✅ Infrastructure successfully provisioned.";
  if (m.includes("who") && (m.includes("tabasum") || m.includes("you"))) return "Tabasum Khan is a Senior DevOps & Platform Engineer from Bhopal, India. She specializes in Kubernetes, AWS, Azure, Terraform, and GitOps. Currently at CloudNexus (Jul 2025), previously Zappian India (2021-2024). Fun fact: she built her own DevOps AI Agent with Ollama!";
  if (m.includes("experience") || m.includes("work")) return "5+ years DevOps experience. CloudNexus (Jul 2025-Present): cloud-native platform engineering. Zappian India (Jun 2021–Dec 2025): CI/CD pipelines with Jenkins, AWS infrastructure, Docker/Kubernetes, security scanning with TruffleHog & Semgrep.";
  if (m.includes("kubernetes") || m.includes("k8s")) return "Tabasum works with AKS (Azure) and EKS (AWS), uses ArgoCD for GitOps, Helm for packaging, KEDA for autoscaling, and Karpenter for node provisioning. Also worked with K3s for lightweight clusters.";
  if (m.includes("terraform")) return "Terraform for AWS & Azure IaC. Built multi-container deployments and Azure Policy-as-Code governance frameworks — reproducible, version-controlled infrastructure at scale.";
  if (m.includes("gitops") || m.includes("argocd")) return "GitOps with ArgoCD — Git as single source of truth. Built a full Jenkins + ArgoCD + DockerHub + K8s pipeline with zero-touch production deployments.";
  if (m.includes("cert")) return "AWS Certified Solutions Architect – Associate (SAA-C03) and AWS Certified Cloud Practitioner (CLF-C02). CKA in progress for 2025.";
  if (m.includes("project")) return "Key projects: 1) Full GitOps CI/CD (Jenkins+ArgoCD+K8s) 2) Multi-container (Docker+Terraform) 3) Azure Policy-as-Code governance 4) Secure pipeline (GitHub OIDC+ECR) 5) K3s upgrade automation.";
  if (m.includes("contact") || m.includes("hire") || m.includes("email")) return "📧 tabasumkhanmca@gmail.com\n💼 linkedin.com/in/tabasum-khan\n🐙 github.com/Tabbukhan\n📍 Bhopal, MP, India\n\nOpen to senior DevOps / Platform Engineering opportunities!";
  if (m.includes("azure")) return "Azure expertise: AKS cluster management, Azure Policy-as-Code for governance, APIM, Blob Storage, Container Registry, and OIDC-based auth. Built a full cloud governance framework with Terraform + Azure Policy.";
  if (m.includes("docker")) return "Docker for containerization — multi-stage Dockerfiles, Docker Compose for local dev, container security scanning. Pushed to both DockerHub and AWS ECR in secure CI/CD pipelines.";
  return "I'm Tabasum's AI assistant! Ask me about her experience, projects, certifications, or anything DevOps/cloud. Try: 'Tell me about her Kubernetes experience' or type 'sudo hire tabasum' 😄";
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();
    if (!message) return NextResponse.json({ error: "No message" }, { status: 400 });

    // Try Gemini API
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const contents = [
        ...(history || []).slice(-6).map((m: { role: string; content: string }) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        { role: "user", parts: [{ text: message }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: { maxOutputTokens: 400, temperature: 0.7 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return NextResponse.json({ reply: text });
      }
    }

    // Fallback
    return NextResponse.json({ reply: getLocalReply(message), fallback: true });
  } catch {
    const body = await req.json().catch(() => ({ message: "" }));
    return NextResponse.json({ reply: getLocalReply(body.message || ""), fallback: true });
  }
}
