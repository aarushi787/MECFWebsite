import { LAB_STAGES, STAGE_OF, makesUnverifiedClaim } from '../../data/complianceContent';
import { NoMappingChip, ReviewMarker } from './ui';

/** MECF capability for a standard, or the explicit "no mapping" state. */
export function CapabilityFact({ code }: { code: string }) {
  const stageId = STAGE_OF[code];
  if (!stageId) return <NoMappingChip />;
  const stage = LAB_STAGES[stageId];
  return (
    <>
      <span>
        Stage {stage.id} · {stage.title}
      </span>
      <span className="mt-1.5 block text-sm text-[var(--mecf-muted)]">{stage.capabilities.join(' · ')}</span>
    </>
  );
}

/** Facility location and operator for a standard, or the explicit "no mapping" state. */
export function FacilityFact({ code }: { code: string }) {
  const stageId = STAGE_OF[code];
  if (!stageId) return <NoMappingChip />;
  const stage = LAB_STAGES[stageId];
  return (
    <>
      <span>{stage.where}</span>
      <span className="mt-1 block text-sm text-[var(--mecf-muted)]">Operator: {stage.operator}</span>
    </>
  );
}

/** Deliverable text; accreditation and certification wording is flagged until verified. */
export function DeliverableFact({ text }: { text: string }) {
  return (
    <>
      <span>{text}</span>
      {makesUnverifiedClaim(text) && (
        <span className="ml-2 align-middle">
          <ReviewMarker>[CLAIM TO VERIFY]</ReviewMarker>
        </span>
      )}
    </>
  );
}
