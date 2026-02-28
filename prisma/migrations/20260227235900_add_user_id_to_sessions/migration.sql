-- Add owner for each interview session.
ALTER TABLE "InterviewSession"
ADD COLUMN "userId" TEXT;

-- Backfill existing rows so the NOT NULL constraint can be applied.
UPDATE "InterviewSession"
SET "userId" = 'legacy-user'
WHERE "userId" IS NULL;

ALTER TABLE "InterviewSession"
ALTER COLUMN "userId" SET NOT NULL;

CREATE INDEX "InterviewSession_userId_createdAt_idx"
ON "InterviewSession"("userId", "createdAt");
