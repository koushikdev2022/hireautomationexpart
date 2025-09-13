import React from 'react'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Services - LLM, Deep Learning, RAG & Automation Solutions',
  description: 'Comprehensive AI services including LLM model building, fine-tuning, deep learning solutions, RAG implementation, automation services, and cloud hosting for enterprise AI applications.',
  keywords: 'LLM model building, AI fine-tuning, deep learning services, RAG solutions, automation services, AI hosting, machine learning consulting',
  openGraph: {
    title: 'AI Services - LLM, Deep Learning, RAG & Automation Solutions',
    description: 'Comprehensive AI services including LLM model building, fine-tuning, deep learning solutions, RAG implementation, and automation services.',
    url: 'https://hireautomationexperts.com/services',
  },
}

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Services Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>
            Comprehensive <span className="highlight">AI Services</span> for 
            <span className="highlight"> Enterprise Success</span>
          </h1>
          <p>
            From LLM model building and fine-tuning to deep learning solutions and automation services, 
            we provide end-to-end AI solutions tailored to your business needs.
          </p>
          <div className="hero-buttons">
            <Link href="/contact" className="btn-primary">
              Get Custom Quote
            </Link>
            <a href="#services-overview" className="btn-secondary">
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services-overview" className="section">
        <div className="container">
          <h2 className="section-title">Our AI Service Portfolio</h2>
          <p className="section-subtitle">
            Specialized expertise across the full spectrum of artificial intelligence and automation technologies
          </p>
          
          <div className="services-grid">
            {/* LLM Model Building */}
            <div className="service-card">
              <div className="service-icon">
                <span>🧠</span>
              </div>
              <h3>LLM Model Building</h3>
              <p>
                Custom large language model development from scratch, including architecture design, 
                training data preparation, model training, and optimization for your specific use cases.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Key Features:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Custom architecture design</li>
                  <li>Domain-specific training</li>
                  <li>Performance optimization</li>
                  <li>Scalable deployment</li>
                </ul>
              </div>
              <Link href="/contact?service=llm" style={{color: '#2563eb', fontWeight: '500', marginTop: '1rem', display: 'inline-block'}}>
                Learn More →
              </Link>
            </div>

            {/* Model Fine-tuning */}
            <div className="service-card">
              <div className="service-icon">
                <span>⚙️</span>
              </div>
              <h3>Model Fine-tuning Services</h3>
              <p>
                Optimize pre-trained models for enhanced performance on your specific tasks and datasets, 
                improving accuracy and reducing computational requirements.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Specializations:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Task-specific optimization</li>
                  <li>Parameter-efficient fine-tuning</li>
                  <li>Transfer learning</li>
                  <li>Model compression</li>
                </ul>
              </div>
              <Link href="/contact?service=fine-tuning" style={{color: '#2563eb', fontWeight: '500', marginTop: '1rem', display: 'inline-block'}}>
                Learn More →
              </Link>
            </div>

            {/* Deep Learning Solutions */}
            <div className="service-card">
              <div className="service-icon">
                <span>🔬</span>
              </div>
              <h3>Deep Learning Solutions</h3>
              <p>
                Advanced neural network architectures for complex pattern recognition, computer vision, 
                natural language processing, and predictive analytics applications.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Technologies:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Convolutional Neural Networks</li>
                  <li>Recurrent Neural Networks</li>
                  <li>Transformer architectures</li>
                  <li>Generative models</li>
                </ul>
              </div>
              <Link href="/contact?service=deep-learning" style={{color: '#2563eb', fontWeight: '500', marginTop: '1rem', display: 'inline-block'}}>
                Learn More →
              </Link>
            </div>

            {/* RAG Implementation */}
            <div className="service-card">
              <div className="service-icon">
                <span>📚</span>
              </div>
              <h3>RAG Implementation</h3>
              <p>
                Retrieval-Augmented Generation systems that combine the power of large language models 
                with your proprietary knowledge base for accurate, contextual responses.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Components:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Document indexing & retrieval</li>
                  <li>Vector database integration</li>
                  <li>Context-aware generation</li>
                  <li>Real-time knowledge updates</li>
                </ul>
              </div>
              <Link href="/contact?service=rag" style={{color: '#2563eb', fontWeight: '500', marginTop: '1rem', display: 'inline-block'}}>
                Learn More →
              </Link>
            </div>

            {/* Automation Services */}
            <div className="service-card">
              <div className="service-icon">
                <span>🤖</span>
              </div>
              <h3>Automation Services</h3>
              <p>
                End-to-end process automation using AI and machine learning to streamline workflows, 
                reduce manual effort, and increase operational efficiency across your organization.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Solutions:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Intelligent document processing</li>
                  <li>Workflow automation</li>
                  <li>Decision automation</li>
                  <li>Process optimization</li>
                </ul>
              </div>
              <Link href="/contact?service=automation" style={{color: '#2563eb', fontWeight: '500', marginTop: '1rem', display: 'inline-block'}}>
                Learn More →
              </Link>
            </div>

            {/* AI Hosting Solutions */}
            <div className="service-card">
              <div className="service-icon">
                <span>☁️</span>
              </div>
              <h3>AI Hosting Solutions</h3>
              <p>
                Scalable, secure cloud infrastructure optimized for AI model deployment, management, 
                and real-time inference with enterprise-grade reliability and performance.
              </p>
              <div style={{marginTop: '1.5rem'}}>
                <h4 style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem'}}>Features:</h4>
                <ul style={{paddingLeft: '1.2rem', color: '#64748b'}}>
                  <li>Auto-scaling infrastructure</li>
                  <li>GPU/TPU optimization</li>
                  <li>Load balancing</li>
                  <li>Real-time monitoring</li>
                </ul>
              </div>
              <Link href="/contact?service=hosting" style={{color: '#2563eb', fontWeight: '500', marginTop: '1rem', display: 'inline-block'}}>
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="section" style={{backgroundColor: '#f8fafc'}}>
        <div className="container">
          <h2 className="section-title">Our Proven Process</h2>
          <p className="section-subtitle">
            A systematic approach to delivering successful AI solutions
          </p>
          
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">1</div>
              <h3>Discovery & Analysis</h3>
              <p>Understand your business needs, technical requirements, and existing infrastructure to design the optimal AI solution.</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">2</div>
              <h3>Design & Planning</h3>
              <p>Create detailed architecture, timeline, and implementation strategy with clear milestones and deliverables.</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">3</div>
              <h3>Development & Training</h3>
              <p>Build, train, and optimize AI models using best practices and cutting-edge techniques for maximum performance.</p>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">4</div>
              <h3>Deployment & Support</h3>
              <p>Deploy solutions to production with comprehensive testing, monitoring, and ongoing support for continuous optimization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Technology Expertise</h2>
          <p className="section-subtitle">
            Leveraging the latest AI frameworks and tools for optimal results
          </p>
          
          <div className="tech-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem'}}>
            <div style={{textAlign: 'center'}}>
              <h4 style={{marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600'}}>ML Frameworks</h4>
              <p style={{color: '#64748b'}}>TensorFlow, PyTorch, Hugging Face, scikit-learn, JAX</p>
            </div>
            
            <div style={{textAlign: 'center'}}>
              <h4 style={{marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600'}}>Cloud Platforms</h4>
              <p style={{color: '#64748b'}}>AWS, Google Cloud, Azure, Kubernetes, Docker</p>
            </div>
            
            <div style={{textAlign: 'center'}}>
              <h4 style={{marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600'}}>Data & Vector DBs</h4>
              <p style={{color: '#64748b'}}>Pinecone, Weaviate, ChromaDB, PostgreSQL, MongoDB</p>
            </div>
            
            <div style={{textAlign: 'center'}}>
              <h4 style={{marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600'}}>MLOps Tools</h4>
              <p style={{color: '#64748b'}}>MLflow, Weights & Biases, Kubeflow, DVC, Airflow</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Business with AI?</h2>
          <p>
            Let's discuss your specific requirements and create a custom AI solution 
            that drives real business value and competitive advantage.
          </p>
          <div className="hero-buttons">
            <Link href="/contact" className="btn-white">
              Start Your AI Project
            </Link>
            <Link href="/about" className="btn-outline-white">
              Learn About Our Team
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ServicesPage