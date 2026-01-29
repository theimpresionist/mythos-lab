# 🏗️ MythosLab Technical Architecture

> **Detailed Technical Specifications for the Collaborative Editorial Platform**

## 📋 Architecture Overview

### System Architecture Diagram
```
┌─────────────────────────────────────────────────────────────────┐
│                        Load Balancer                           │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────┴───────────────────────────────────────────┐
│                    Frontend Layer                              │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │   Web App   │  │ Mobile App  │  │  Admin UI   │            │
│  │ (React/Vue) │  │(React Native│  │   (React)   │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────┴───────────────────────────────────────────┐
│                     API Gateway                                │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │    Auth     │  │   Rate      │  │   Request   │            │
│  │ Middleware  │  │ Limiting    │  │  Routing    │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────┴───────────────────────────────────────────┐
│                  Microservices Layer                           │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │   Content   │ │ Editorial   │ │Collaboration│ │    User     ││
│ │  Service    │ │  Service    │ │  Service    │ │  Service    ││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │Notification │ │   Search    │ │   File      │ │ Analytics   ││
│ │  Service    │ │  Service    │ │  Service    │ │  Service    ││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────┴───────────────────────────────────────────┐
│                    Data Layer                                  │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │ PostgreSQL  │ │    Redis    │ │Elasticsearch│ │   S3/CDN    ││
│ │ (Primary)   │ │   (Cache)   │ │  (Search)   │ │ (Storage)   ││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 🗄️ Database Schema Design

### Core Entities

#### Users & Authentication
```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    role user_role NOT NULL DEFAULT 'author',
    organization_id UUID REFERENCES organizations(id),
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE
);

-- Organizations table
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    settings JSONB DEFAULT '{}',
    subscription_tier VARCHAR(50) DEFAULT 'free',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User roles enum
CREATE TYPE user_role AS ENUM (
    'author', 'editor', 'reviewer', 'publisher', 'admin'
);
```

#### Content Management
```sql
-- Projects table
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    template_type VARCHAR(100),
    settings JSONB DEFAULT '{}',
    status project_status DEFAULT 'active',
    created_by UUID REFERENCES users(id) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Stories table
CREATE TABLE stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) NOT NULL,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    content JSONB NOT NULL, -- Rich content structure
    metadata JSONB DEFAULT '{}',
    status story_status DEFAULT 'draft',
    version INTEGER DEFAULT 1,
    word_count INTEGER DEFAULT 0,
    created_by UUID REFERENCES users(id) NOT NULL,
    assigned_to UUID REFERENCES users(id),
    due_date TIMESTAMP WITH TIME ZONE,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Story versions for change tracking
CREATE TABLE story_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID REFERENCES stories(id) NOT NULL,
    version_number INTEGER NOT NULL,
    content JSONB NOT NULL,
    changes_summary TEXT,
    created_by UUID REFERENCES users(id) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(story_id, version_number)
);

-- Status enums
CREATE TYPE project_status AS ENUM ('active', 'archived', 'deleted');
CREATE TYPE story_status AS ENUM (
    'draft', 'in_review', 'needs_revision', 'approved', 'published'
);
```

#### Editorial Workflow
```sql
-- Reviews table
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID REFERENCES stories(id) NOT NULL,
    reviewer_id UUID REFERENCES users(id) NOT NULL,
    review_type review_type NOT NULL,
    status review_status DEFAULT 'pending',
    feedback JSONB, -- Structured feedback data
    decision review_decision,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Comments for inline feedback
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID REFERENCES stories(id) NOT NULL,
    user_id UUID REFERENCES users(id) NOT NULL,
    parent_id UUID REFERENCES comments(id), -- For threaded comments
    content TEXT NOT NULL,
    position JSONB, -- Position in document (line, character, etc.)
    resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Review enums
CREATE TYPE review_type AS ENUM ('editorial', 'fact_check', 'peer_review');
CREATE TYPE review_status AS ENUM ('pending', 'in_progress', 'completed');
CREATE TYPE review_decision AS ENUM ('approve', 'reject', 'needs_revision');
```

#### Collaboration Features
```sql
-- Real-time sessions
CREATE TABLE collaboration_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID REFERENCES stories(id) NOT NULL,
    user_id UUID REFERENCES users(id) NOT NULL,
    cursor_position JSONB,
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity logs
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) NOT NULL,
    entity_type VARCHAR(50) NOT NULL, -- 'story', 'project', 'comment', etc.
    entity_id UUID NOT NULL,
    action VARCHAR(100) NOT NULL, -- 'create', 'update', 'delete', etc.
    details JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Permissions
CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) NOT NULL,
    resource_type VARCHAR(50) NOT NULL, -- 'project', 'story', 'organization'
    resource_id UUID NOT NULL,
    permission_level permission_level NOT NULL,
    granted_by UUID REFERENCES users(id) NOT NULL,
    granted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, resource_type, resource_id)
);

CREATE TYPE permission_level AS ENUM ('read', 'write', 'admin');
```

## 🔧 API Architecture

### RESTful API Design

#### Authentication Endpoints
```
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
GET    /api/auth/me
PUT    /api/auth/profile
```

#### Content Management
```
# Projects
GET    /api/projects
POST   /api/projects
GET    /api/projects/:id
PUT    /api/projects/:id
DELETE /api/projects/:id

# Stories
GET    /api/projects/:projectId/stories
POST   /api/projects/:projectId/stories
GET    /api/stories/:id
PUT    /api/stories/:id
DELETE /api/stories/:id
GET    /api/stories/:id/versions
POST   /api/stories/:id/versions

# Templates
GET    /api/templates
GET    /api/templates/:type
```

#### Editorial Workflow
```
# Reviews
GET    /api/stories/:id/reviews
POST   /api/stories/:id/reviews
PUT    /api/reviews/:id
GET    /api/reviews/:id

# Comments
GET    /api/stories/:id/comments
POST   /api/stories/:id/comments
PUT    /api/comments/:id
DELETE /api/comments/:id
```

#### Collaboration
```
# Real-time collaboration
GET    /api/stories/:id/sessions
POST   /api/stories/:id/sessions
DELETE /api/stories/:id/sessions/:sessionId

# Activity
GET    /api/activity
GET    /api/projects/:id/activity
GET    /api/stories/:id/activity
```

### WebSocket Events

#### Real-time Collaboration
```javascript
// Client to Server
{
  type: 'join_story',
  storyId: 'uuid',
  userId: 'uuid'
}

{
  type: 'cursor_move',
  storyId: 'uuid',
  position: { line: 10, character: 25 }
}

{
  type: 'text_change',
  storyId: 'uuid',
  operation: {
    type: 'insert',
    position: { line: 10, character: 25 },
    text: 'Hello world'
  }
}

// Server to Client
{
  type: 'user_joined',
  user: { id: 'uuid', name: 'John Doe', avatar: 'url' }
}

{
  type: 'cursor_update',
  userId: 'uuid',
  position: { line: 10, character: 25 }
}

{
  type: 'content_update',
  operation: {
    type: 'insert',
    position: { line: 10, character: 25 },
    text: 'Hello world'
  },
  userId: 'uuid'
}
```

## 🔐 Security Architecture

### Authentication & Authorization
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   OAuth 2.0     │    │      JWT        │    │     RBAC        │
│   Provider      │◄──►│   Token Auth    │◄──►│  Authorization  │
│ (Google, GitHub)│    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Security Measures
- **JWT Tokens**: Short-lived access tokens with refresh token rotation
- **Rate Limiting**: API endpoint protection with Redis-based rate limiting
- **Input Validation**: Comprehensive input sanitization and validation
- **CORS Configuration**: Strict cross-origin resource sharing policies
- **SQL Injection Prevention**: Parameterized queries and ORM usage
- **XSS Protection**: Content Security Policy and input sanitization
- **Data Encryption**: At-rest encryption for sensitive data
- **Audit Logging**: Comprehensive activity logging for security monitoring

## 🚀 Deployment Architecture

### Container Orchestration
```yaml
# docker-compose.yml (Development)
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - REACT_APP_API_URL=http://localhost:8000
  
  api:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/mythoslab
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
  
  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=mythoslab
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
    volumes:
      - postgres_data:/var/lib/postgresql/data
  
  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
  
  elasticsearch:
    image: elasticsearch:8.8.0
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
    volumes:
      - elasticsearch_data:/usr/share/elasticsearch/data

volumes:
  postgres_data:
  redis_data:
  elasticsearch_data:
```

### Production Deployment (Kubernetes)
```yaml
# k8s-deployment.yml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mythoslab-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: mythoslab-api
  template:
    metadata:
      labels:
        app: mythoslab-api
    spec:
      containers:
      - name: api
        image: mythoslab/api:latest
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: mythoslab-secrets
              key: database-url
        - name: REDIS_URL
          valueFrom:
            secretKeyRef:
              name: mythoslab-secrets
              key: redis-url
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
```

## 📊 Monitoring & Observability

### Application Monitoring
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Prometheus    │    │     Grafana     │    │   AlertManager  │
│   (Metrics)     │◄──►│  (Dashboards)   │◄──►│  (Alerting)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│      Jaeger     │    │   ELK Stack     │    │    Sentry       │
│   (Tracing)     │    │   (Logging)     │    │ (Error Track)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Key Metrics
- **Performance**: Response time, throughput, error rates
- **Business**: User engagement, content creation rates, review cycles
- **Infrastructure**: CPU, memory, disk usage, network traffic
- **Security**: Failed login attempts, suspicious activities

## 🔄 Data Migration Strategy

### Migration from Current System
```javascript
// Migration script structure
const migrationSteps = [
  {
    name: 'Create Organizations',
    execute: async () => {
      // Create default organization for existing users
    }
  },
  {
    name: 'Migrate Stories',
    execute: async () => {
      // Convert localStorage JSON to database records
      // Preserve story structure and metadata
    }
  },
  {
    name: 'Setup User Accounts',
    execute: async () => {
      // Create user accounts for story authors
      // Assign appropriate roles
    }
  },
  {
    name: 'Convert Characters & Timeline',
    execute: async () => {
      // Migrate character profiles and timeline events
      // Link to appropriate stories
    }
  }
];
```

## 🧪 Testing Strategy

### Test Pyramid
```
                    ┌─────────────────┐
                    │   E2E Tests     │ (10%)
                    │   (Cypress)     │
                ┌───┴─────────────────┴───┐
                │  Integration Tests      │ (20%)
                │     (Jest + RTL)        │
            ┌───┴─────────────────────────┴───┐
            │        Unit Tests               │ (70%)
            │    (Jest + Testing Library)     │
            └─────────────────────────────────┘
```

### Testing Tools
- **Unit Tests**: Jest, React Testing Library
- **Integration Tests**: Supertest for API testing
- **E2E Tests**: Cypress for full user journey testing
- **Performance Tests**: Artillery for load testing
- **Security Tests**: OWASP ZAP for security scanning

## 📈 Performance Optimization

### Frontend Optimization
- **Code Splitting**: Route-based and component-based splitting
- **Lazy Loading**: Images, components, and routes
- **Caching**: Service worker for offline capabilities
- **Bundle Optimization**: Tree shaking and minification
- **CDN**: Static asset delivery via CDN

### Backend Optimization
- **Database Indexing**: Strategic indexes for query performance
- **Connection Pooling**: Efficient database connection management
- **Caching Strategy**: Redis for session and query caching
- **API Optimization**: GraphQL for efficient data fetching
- **Background Jobs**: Queue system for heavy operations

### Real-time Performance
- **WebSocket Optimization**: Connection pooling and message batching
- **Operational Transform**: Efficient conflict resolution algorithms
- **Delta Sync**: Only sync changed content portions
- **Presence Optimization**: Efficient user presence tracking

---

**Document Version**: 1.0  
**Last Updated**: January 29, 2026  
**Status**: Technical Design Phase  
**Next Review**: February 15, 2026
