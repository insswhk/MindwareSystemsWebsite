# Maintenance Guide - Mindware Systems Website

**Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Website**: https://www.mindwaresys.com

---

## Table of Contents

1. [Overview](#overview)
2. [Regular Maintenance Tasks](#regular-maintenance-tasks)
3. [Content Updates](#content-updates)
4. [Database Maintenance](#database-maintenance)
5. [Security Updates](#security-updates)
6. [Performance Monitoring](#performance-monitoring)
7. [Backup Procedures](#backup-procedures)
8. [Log Management](#log-management)
9. [Dependency Updates](#dependency-updates)
10. [Troubleshooting Common Issues](#troubleshooting-common-issues)
11. [Emergency Procedures](#emergency-procedures)
12. [Maintenance Schedule](#maintenance-schedule)

---

## Overview

This guide covers ongoing maintenance procedures to keep the Mindware Systems website running smoothly, securely, and efficiently.

### Maintenance Goals

- **Uptime**: 99.9% availability
- **Performance**: Page load < 3 seconds
- **Security**: Zero unpatched vulnerabilities
- **Data Integrity**: Regular backups with tested restoration

---

## Regular Maintenance Tasks

### Daily Tasks

#### 1. Monitor Application Health

**Check**:
- Website is accessible
- Contact form works
- No error messages in logs

**Tools**:
```bash
# Check if server is running
pm2 status

# View recent logs
pm2 logs mindware-website --lines 50
```

#### 2. Review Error Logs

**Location**: 
- PM2 logs: `~/.pm2/logs/`
- Application logs: Check server console

**Action**:
- Investigate any ERROR level messages
- Fix critical issues immediately

#### 3. Check Database Connectivity

```bash
# Test database connection
psql $DATABASE_URL -c "SELECT 1;"
```

### Weekly Tasks

#### 1. Review Contact Submissions

**Purpose**: Respond to leads and inquiries

**Steps**:
1. Access database
2. Query recent submissions:
   ```sql
   SELECT * FROM contact_submissions 
   WHERE created_at > NOW() - INTERVAL '7 days'
   ORDER BY created_at DESC;
   ```
3. Respond to all inquiries
4. Archive or delete spam

#### 2. Check Disk Space

```bash
# Check available disk space
df -h

# Clean up if needed
pm2 flush  # Clear PM2 logs
```

#### 3. Monitor Performance Metrics

**Check**:
- Average response time
- CPU usage
- Memory usage
- Database query performance

**Tools**:
```bash
pm2 monit
```

#### 4. Review Security Alerts

- Check for dependency vulnerabilities
- Review access logs for suspicious activity
- Verify SSL certificate validity

### Monthly Tasks

#### 1. Full Backup

**Database Backup**:
```bash
# Create backup
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql

# Verify backup
psql $DATABASE_URL < backup_$(date +%Y%m%d).sql --dry-run
```

**Code Backup**:
```bash
# Ensure code is in Git
git push origin main

# Tag release
git tag -a v1.0.$(date +%Y%m%d) -m "Monthly backup"
git push --tags
```

#### 2. Update Dependencies

```bash
# Check for updates
npm outdated

# Update non-breaking changes
npm update

# Test after updates
npm run check
npm run build
```

#### 3. SSL Certificate Check

```bash
# Check certificate expiration
openssl s_client -connect www.mindwaresys.com:443 -servername www.mindwaresys.com 2>/dev/null | openssl x509 -noout -dates
```

#### 4. Performance Audit

- Run Lighthouse audit
- Check page load times
- Analyze database query performance
- Review and optimize slow queries

### Quarterly Tasks

#### 1. Security Audit

**Steps**:
1. Run security scan:
   ```bash
   npm audit
   npm audit fix
   ```
2. Review access controls
3. Update passwords/keys
4. Check for SQL injection vulnerabilities
5. Test XSS protection

#### 2. Disaster Recovery Test

**Steps**:
1. Simulate server failure
2. Test backup restoration
3. Verify failover procedures
4. Document any issues
5. Update DR plan

#### 3. Code Review

**Review**:
- Code quality
- Best practices compliance
- Documentation completeness
- Performance optimizations

#### 4. Analytics Review

**Analyze**:
- Traffic patterns
- Popular pages
- Conversion rates
- User behavior

---

## Content Updates

### Updating Text Content

#### Website Copy

**Location**: `client/src/components/sections/`

**Steps**:
1. Navigate to the appropriate section file
2. Update text content
3. Test locally:
   ```bash
   npm run dev
   ```
4. Commit changes:
   ```bash
   git add .
   git commit -m "Update: [description]"
   git push origin main
   ```
5. Deploy to production

**Example**: Update Hero Section

```typescript
// client/src/components/sections/HeroSection.tsx

// Find and update
<h1>Your New Headline Here</h1>
<p>Your updated description here</p>
```

#### SEO Meta Tags

**Location**: `client/src/pages/Home.tsx`

```typescript
<Helmet>
  <title>Your New Title</title>
  <meta name="description" content="Your new description" />
</Helmet>
```

### Adding New Pages

**Steps**:

1. **Create Page Component**
   ```bash
   # Create new file
   touch client/src/pages/NewPage.tsx
   ```

2. **Add Route**
   ```typescript
   // client/src/App.tsx
   import NewPage from "@/pages/NewPage";
   
   <Route path="/new-page" component={NewPage} />
   ```

3. **Update Navigation**
   ```typescript
   // client/src/components/layout/Header.tsx
   // Add menu item
   ```

### Adding New Features

**Location**: `client/src/components/sections/FeaturesSection.tsx`

```typescript
const features = [
  // Add new feature
  {
    icon: NewIcon,
    title: "New Feature",
    description: "Description of new feature"
  }
];
```

### Updating Images

**Steps**:
1. Optimize images (compress, resize)
2. Place in `client/public/` or `attached_assets/`
3. Update image references in components
4. Test on all devices

---

## Database Maintenance

### Regular Database Tasks

#### 1. Vacuum Database (PostgreSQL)

**Purpose**: Reclaim storage and optimize performance

```sql
-- Vacuum all tables
VACUUM ANALYZE;

-- Vacuum specific table
VACUUM ANALYZE contact_submissions;
```

**Schedule**: Weekly

#### 2. Monitor Database Size

```sql
-- Check database size
SELECT pg_size_pretty(pg_database_size('mindware_db'));

-- Check table sizes
SELECT 
  table_name,
  pg_size_pretty(pg_total_relation_size(quote_ident(table_name))) AS size
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY pg_total_relation_size(quote_ident(table_name)) DESC;
```

#### 3. Check for Slow Queries

```sql
-- Enable query logging
ALTER SYSTEM SET log_min_duration_statement = 1000; -- Log queries > 1s
SELECT pg_reload_conf();

-- View slow query log
-- Check PostgreSQL log files
```

#### 4. Update Statistics

```sql
-- Update table statistics for query planner
ANALYZE;
```

### Database Cleanup

#### Remove Old Contact Submissions

**Purpose**: Archive or delete old submissions

```sql
-- View submissions older than 1 year
SELECT * FROM contact_submissions 
WHERE created_at < NOW() - INTERVAL '1 year';

-- Archive before deleting
-- Export to CSV or backup table

-- Delete old submissions (optional)
DELETE FROM contact_submissions 
WHERE created_at < NOW() - INTERVAL '2 years';
```

#### Remove Spam Submissions

```sql
-- Identify potential spam
SELECT * FROM contact_submissions 
WHERE message LIKE '%[spam keywords]%';

-- Delete spam
DELETE FROM contact_submissions WHERE id = [spam_id];
```

---

## Security Updates

### Weekly Security Checks

#### 1. Scan for Vulnerabilities

```bash
# Check npm packages
npm audit

# Auto-fix non-breaking issues
npm audit fix

# Review and manually fix breaking changes
npm audit fix --force  # Use with caution
```

#### 2. Review Access Logs

**Check for**:
- Unusual traffic patterns
- Failed login attempts
- Suspicious IP addresses
- SQL injection attempts

#### 3. Update Passwords

**Recommended**: Change database passwords quarterly

```sql
-- Change PostgreSQL password
ALTER USER mindware_user WITH PASSWORD 'new_secure_password';

-- Update DATABASE_URL with new password
```

### Security Best Practices

#### Environment Variables

**Never commit**:
- Database credentials
- API keys
- Secret tokens

**Always use**:
- Environment variables
- Secret management services
- Encrypted storage

#### SSL/TLS

**Check certificate**:
```bash
# Verify SSL
curl -vI https://www.mindwaresys.com

# Check expiration
openssl s_client -connect www.mindwaresys.com:443 -servername www.mindwaresys.com 2>/dev/null | openssl x509 -noout -dates
```

**Renew before expiration**:
```bash
# Let's Encrypt renewal
sudo certbot renew
```

---

## Performance Monitoring

### Key Metrics to Monitor

#### 1. Response Time

**Target**: < 500ms for API calls

**Monitor**:
```bash
# Using curl
curl -w "@curl-format.txt" -o /dev/null -s https://www.mindwaresys.com
```

Create `curl-format.txt`:
```
time_total: %{time_total}s\n
```

#### 2. Database Performance

```sql
-- Check connection count
SELECT count(*) FROM pg_stat_activity;

-- Check long-running queries
SELECT pid, now() - query_start as duration, query 
FROM pg_stat_activity 
WHERE state = 'active' 
ORDER BY duration DESC;
```

#### 3. Server Resources

```bash
# CPU and memory
pm2 monit

# Detailed system stats
top
htop
```

### Performance Optimization

#### Enable Caching

**Browser Caching** (Nginx):
```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 365d;
    add_header Cache-Control "public, no-transform";
}
```

#### Database Indexing

```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_contact_created_at 
ON contact_submissions(created_at);

CREATE INDEX idx_contact_email 
ON contact_submissions(email);
```

#### Compress Responses

```javascript
// Add to server/index.ts
import compression from 'compression';
app.use(compression());
```

---

## Backup Procedures

### Automated Backups

#### Database Backup Script

Create `backup.sh`:

```bash
#!/bin/bash

# Configuration
BACKUP_DIR="/var/backups/mindware"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/backup_$DATE.sql"
RETENTION_DAYS=30

# Create backup directory
mkdir -p $BACKUP_DIR

# Create backup
pg_dump $DATABASE_URL > $BACKUP_FILE

# Compress backup
gzip $BACKUP_FILE

# Remove old backups
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +$RETENTION_DAYS -delete

echo "Backup completed: $BACKUP_FILE.gz"
```

**Schedule with cron**:
```bash
# Edit crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * /path/to/backup.sh
```

#### Code Backup

**Automatic via Git**:
```bash
# Push to remote repository daily
git add .
git commit -m "Daily backup $(date +%Y-%m-%d)"
git push origin main
```

### Backup Restoration

#### Restore Database

```bash
# Restore from backup
gunzip backup_20251111.sql.gz
psql $DATABASE_URL < backup_20251111.sql
```

#### Verify Restoration

```sql
-- Check data integrity
SELECT COUNT(*) FROM contact_submissions;
SELECT * FROM contact_submissions ORDER BY created_at DESC LIMIT 10;
```

### Backup Testing

**Monthly**: Test restoring from backup

**Steps**:
1. Create test database
2. Restore backup to test database
3. Verify data integrity
4. Document any issues
5. Delete test database

---

## Log Management

### Log Locations

- **PM2 Logs**: `~/.pm2/logs/`
- **Nginx Logs**: `/var/log/nginx/`
- **PostgreSQL Logs**: `/var/log/postgresql/`

### Log Rotation

**PM2 Log Rotation**:
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
pm2 set pm2-logrotate:compress true
```

### Analyzing Logs

#### Error Analysis

```bash
# Find errors in PM2 logs
pm2 logs --err | grep ERROR

# Count errors
pm2 logs --err | grep ERROR | wc -l
```

#### Access Patterns

```bash
# Analyze Nginx access log
cat /var/log/nginx/access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -10
```

---

## Dependency Updates

### Checking for Updates

```bash
# List outdated packages
npm outdated

# Show dependency tree
npm ls
```

### Update Strategy

#### Patch Updates (Safe)

```bash
# Update patch versions only
npm update
```

#### Minor Updates (Test Required)

```bash
# Update minor versions
npm update --minor
```

#### Major Updates (Careful)

```bash
# Update one package at a time
npm install package@latest

# Test thoroughly
npm run check
npm run build
npm run dev
```

### Update Checklist

- [ ] Check release notes
- [ ] Update in development first
- [ ] Run type checking: `npm run check`
- [ ] Build successfully: `npm run build`
- [ ] Test locally: `npm run dev`
- [ ] Test all features
- [ ] Create backup
- [ ] Deploy to production
- [ ] Monitor for issues

---

## Troubleshooting Common Issues

### Site is Down

**Steps**:
1. Check if server is running:
   ```bash
   pm2 status
   ```

2. Restart if needed:
   ```bash
   pm2 restart mindware-website
   ```

3. Check logs:
   ```bash
   pm2 logs mindware-website --lines 100
   ```

4. Verify database connection

### Contact Form Not Working

**Check**:
1. Database connectivity
2. API endpoint availability
3. Browser console for errors
4. Server logs for errors

**Test**:
```bash
# Test API endpoint
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","company":"Test","message":"Test message"}'
```

### Slow Performance

**Diagnose**:
1. Check server resources
2. Analyze database queries
3. Review slow query log
4. Check network latency

**Optimize**:
- Add database indexes
- Enable caching
- Optimize images
- Use CDN

---

## Emergency Procedures

### Server Crash

1. **Assess**: Check error logs
2. **Restart**: `pm2 restart mindware-website`
3. **Monitor**: Watch logs for recurring errors
4. **Fix**: Address root cause
5. **Document**: Log incident details

### Database Failure

1. **Alert**: Notify team immediately
2. **Assess**: Determine extent of failure
3. **Restore**: Use most recent backup
4. **Verify**: Test restored database
5. **Resume**: Bring site back online
6. **Post-Mortem**: Analyze and prevent recurrence

### Security Breach

1. **Isolate**: Take affected systems offline
2. **Assess**: Determine scope of breach
3. **Contain**: Change all passwords/keys
4. **Restore**: From clean backup
5. **Investigate**: Root cause analysis
6. **Notify**: Inform affected parties if needed
7. **Patch**: Fix vulnerabilities
8. **Monitor**: Watch for further attempts

---

## Maintenance Schedule

### Daily
- ✓ Monitor application health
- ✓ Review error logs
- ✓ Check database connectivity

### Weekly
- ✓ Review contact submissions
- ✓ Check disk space
- ✓ Monitor performance metrics
- ✓ Review security alerts
- ✓ Database vacuum

### Monthly
- ✓ Full backup
- ✓ Update dependencies
- ✓ SSL certificate check
- ✓ Performance audit

### Quarterly
- ✓ Security audit
- ✓ Disaster recovery test
- ✓ Code review
- ✓ Analytics review
- ✓ Password rotation

### Annually
- ✓ Infrastructure review
- ✓ Technology stack evaluation
- ✓ Comprehensive security audit
- ✓ Disaster recovery plan update

---

## Maintenance Log Template

Keep a maintenance log for all activities:

```
Date: YYYY-MM-DD
Task: [Description]
Performed By: [Name]
Duration: [Time]
Issues Found: [Any issues]
Resolution: [How resolved]
Notes: [Additional info]
```

---

## Contact for Maintenance Issues

**Technical Support**: info@mindwaresys.com  
**Emergency Contact**: [Emergency phone/email]

---

**Document Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Maintained By**: Mindware Systems Development Team
