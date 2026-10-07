package com.krushibajarsamiti.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "quality_checks")
public class QualityCheck {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "check_id")
    private Long checkId;

    @Column(name = "lot_id", nullable = false, unique = true)
    private Long lotId;

    @Column(name = "moisture_percentage", nullable = false)
    private Double moisturePercentage;

    @Column(name = "damaged_percentage", nullable = false)
    private Double damagedPercentage;

    @Column(name = "foreign_material_percentage", nullable = false)
    private Double foreignMaterialPercentage;

    @Column(name = "visual_assessment", nullable = false)
    private String visualAssessment;

    @Column(name = "assigned_grade", nullable = false)
    private String assignedGrade; // GRADE_A, GRADE_B, GRADE_C, REJECTED

    @Column(name = "inspection_result", nullable = false)
    private String inspectionResult; // ACCEPTED, DOWNGRADED, REJECTED

    @Column(name = "inspector_name", nullable = false)
    private String inspectorName;

    @Column(name = "inspector_remarks")
    private String inspectorRemarks;

    @Column(name = "inspected_at")
    private LocalDateTime inspectedAt = LocalDateTime.now();

    public QualityCheck() {}

    public Long getCheckId() { return checkId; }
    public void setCheckId(Long checkId) { this.checkId = checkId; }

    public Long getLotId() { return lotId; }
    public void setLotId(Long lotId) { this.lotId = lotId; }

    public Double getMoisturePercentage() { return moisturePercentage; }
    public void setMoisturePercentage(Double moisturePercentage) { this.moisturePercentage = moisturePercentage; }

    public Double getDamagedPercentage() { return damagedPercentage; }
    public void setDamagedPercentage(Double damagedPercentage) { this.damagedPercentage = damagedPercentage; }

    public Double getForeignMaterialPercentage() { return foreignMaterialPercentage; }
    public void setForeignMaterialPercentage(Double foreignMaterialPercentage) { this.foreignMaterialPercentage = foreignMaterialPercentage; }

    public String getVisualAssessment() { return visualAssessment; }
    public void setVisualAssessment(String visualAssessment) { this.visualAssessment = visualAssessment; }

    public String getAssignedGrade() { return assignedGrade; }
    public void setAssignedGrade(String assignedGrade) { this.assignedGrade = assignedGrade; }

    public String getInspectionResult() { return inspectionResult; }
    public void setInspectionResult(String inspectionResult) { this.inspectionResult = inspectionResult; }

    public String getInspectorName() { return inspectorName; }
    public void setInspectorName(String inspectorName) { this.inspectorName = inspectorName; }

    public String getInspectorRemarks() { return inspectorRemarks; }
    public void setInspectorRemarks(String inspectorRemarks) { this.inspectorRemarks = inspectorRemarks; }

    public LocalDateTime getInspectedAt() { return inspectedAt; }
    public void setInspectedAt(LocalDateTime inspectedAt) { this.inspectedAt = inspectedAt; }
}
